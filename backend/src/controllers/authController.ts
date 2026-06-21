import bcrypt from 'bcryptjs';
import { Response } from 'express';
import { z } from 'zod';
import { User } from '../models/User.js';
import { generateToken } from '../middleware/auth.js';
import type { AuthRequest } from '../types/index.js';

const registerSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(6).max(128),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function register(req: AuthRequest, res: Response): Promise<void> {
  const { name, email, password } = registerSchema.parse(req.body);

  const existing = await User.findOne({ email });
  if (existing) {
    res.status(409).json({ success: false, message: 'Email already registered' });
    return;
  }

  const hashed = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, password: hashed });

  const token = generateToken({
    id: String(user._id),
    email: user.email,
    name: user.name,
    role: user.role,
  });

  res.status(201).json({
    success: true,
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      onboardingCompleted: user.onboardingCompleted,
      preferences: user.preferences,
      accessibility: user.accessibility,
    },
  });
}

export async function login(req: AuthRequest, res: Response): Promise<void> {
  const { email, password } = loginSchema.parse(req.body);

  const user = await User.findOne({ email });
  if (!user?.password) {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
    return;
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
    return;
  }

  const token = generateToken({
    id: String(user._id),
    email: user.email,
    name: user.name,
    role: user.role,
  });

  res.json({
    success: true,
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      onboardingCompleted: user.onboardingCompleted,
      preferences: user.preferences,
      accessibility: user.accessibility,
    },
  });
}

export async function getProfile(req: AuthRequest, res: Response): Promise<void> {
  const user = await User.findById(req.user?.id).select('-password');
  if (!user) {
    res.status(404).json({ success: false, message: 'User not found' });
    return;
  }

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    onboardingCompleted: user.onboardingCompleted,
    preferences: user.preferences,
    accessibility: user.accessibility,
    createdAt: user.createdAt,
  });
}

export async function updatePreferences(req: AuthRequest, res: Response): Promise<void> {
  const schema = z.object({
    ageGroup: z.enum(['Grade 1-5', 'Grade 6-8', 'Grade 9-12', 'College', 'Professional']).optional(),
    language: z.enum(['English', 'Hindi', 'Bengali']).optional(),
    learningStyle: z.enum(['Visual', 'Audio', 'Reading', 'Mixed']).optional(),
    interests: z.array(z.string()).optional(),
    onboardingCompleted: z.boolean().optional(),
  });

  const data = schema.parse(req.body);

  const user = await User.findByIdAndUpdate(
    req.user?.id,
    {
      $set: {
        ...(data.ageGroup && { 'preferences.ageGroup': data.ageGroup }),
        ...(data.language && { 'preferences.language': data.language }),
        ...(data.learningStyle && { 'preferences.learningStyle': data.learningStyle }),
        ...(data.interests && { 'preferences.interests': data.interests }),
        ...(data.onboardingCompleted !== undefined && { onboardingCompleted: data.onboardingCompleted }),
      },
    },
    { new: true }
  ).select('-password');

  res.json({ success: true, user });
}

export async function updateAccessibility(req: AuthRequest, res: Response): Promise<void> {
  const schema = z.object({
    subtitles: z.boolean().optional(),
    imageDescriptions: z.boolean().optional(),
    highContrast: z.boolean().optional(),
  });

  const data = schema.parse(req.body);

  await User.findByIdAndUpdate(req.user?.id, {
    $set: {
      ...(data.subtitles !== undefined && { 'accessibility.subtitles': data.subtitles }),
      ...(data.imageDescriptions !== undefined && { 'accessibility.imageDescriptions': data.imageDescriptions }),
      ...(data.highContrast !== undefined && { 'accessibility.highContrast': data.highContrast }),
    },
  });

  res.json({ success: true });
}

export async function updateProfile(req: AuthRequest, res: Response): Promise<void> {
  const schema = z.object({
    name: z.string().min(2).max(100).optional(),
  });

  const data = schema.parse(req.body);
  const user = await User.findByIdAndUpdate(req.user?.id, data, { new: true }).select('-password');
  res.json({ success: true, user });
}
