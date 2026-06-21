import type { GenerationRequest, QuizQuestion } from '../types/index.js';

const MERMAID_TEMPLATES: Record<string, string> = {
  'Computer Science': `graph TD
    A[Start] --> B{Is mid element target?}
    B -->|Yes| C[Return index]
    B -->|No| D{Target < mid?}
    D -->|Yes| E[Search left half]
    D -->|No| F[Search right half]
    E --> B
    F --> B`,
  Mathematics: `graph LR
    A[Quadratic ax²+bx+c=0] --> B[Identify a, b, c]
    B --> C[Calculate Δ = b²-4ac]
    C --> D{Δ ≥ 0?}
    D -->|Yes| E[x = (-b±√Δ)/2a]
    D -->|No| F[Complex roots]`,
  Geography: `graph TD
    A[Sun heats land] --> B[Low pressure over land]
    B --> C[Moist air from ocean]
    C --> D[Rising air cools]
    D --> E[Condensation]
    E --> F[Heavy rainfall]`,
};

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function buildLessonContent(request: GenerationRequest) {
  const { topic, subject, difficulty, language } = request;
  const langNote = language !== 'English' ? ` (${language} localized content)` : '';

  return {
    estimatedTime: difficulty === 'Beginner' ? '10 mins' : difficulty === 'Intermediate' ? '15 mins' : '25 mins',
    learningObjectives: [
      `Understand the core concepts of ${topic}${langNote}`,
      `Apply ${topic} to solve practical ${subject.toLowerCase()} problems`,
      `Analyze complexity and real-world applications at ${difficulty.toLowerCase()} level`,
    ],
    conceptExplanation: {
      introduction: `${topic} is a fundamental concept in ${subject} that forms the foundation for advanced learning. This ${difficulty.toLowerCase()}-level lesson provides a comprehensive exploration tailored for effective understanding.`,
      coreIdea: `The core principle of ${topic} revolves around systematic problem decomposition. By breaking complex problems into manageable steps, learners can build intuition and mastery progressively.`,
      whyItWorks: `${topic} works because it leverages established mathematical and logical principles. The approach ensures efficiency, accuracy, and scalability across various problem sizes and contexts.`,
      realWorldUsage: `From software engineering to geographic analysis, ${topic} appears in search algorithms, optimization problems, climate modeling, and countless everyday applications that require structured thinking.`,
    },
    examples: [
      {
        title: `Example 1: Basic ${topic}`,
        content: `Consider a simple scenario demonstrating ${topic}. We start with foundational inputs and walk through the logical progression step by step, building confidence with each iteration.`,
      },
      {
        title: `Example 2: Intermediate Application`,
        content: `This example introduces edge cases and variations. We explore how ${topic} adapts to different constraints while maintaining correctness and efficiency.`,
      },
      {
        title: `Example 3: Advanced Challenge`,
        content: `A comprehensive problem combining multiple concepts. This ${difficulty.toLowerCase()}-level challenge tests deep understanding and practical application skills.`,
      },
    ],
    stepByStepSolution: [
      `Step 1: Identify the problem requirements and constraints for ${topic}`,
      `Step 2: Set up the initial conditions and define input parameters`,
      `Step 3: Apply the core algorithm or methodology systematically`,
      `Step 4: Verify results and analyze time/space complexity`,
      `Step 5: Review edge cases and optimize the solution if needed`,
    ],
    diagram: {
      type: 'mermaid' as const,
      code: MERMAID_TEMPLATES[subject] ?? MERMAID_TEMPLATES['Computer Science'],
    },
    audio: {
      url: '/api/media/sample-audio.mp3',
      duration: 120,
    },
    video: {
      url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      duration: 180,
      subtitles: '/api/media/sample-subtitles.vtt',
    },
    confidence: {
      score: 88 + Math.floor(Math.random() * 10),
      hallucinationRisk: 'Low' as const,
    },
    sources: [
      { title: 'NCERT Textbook', url: 'https://ncert.nic.in' },
      { title: 'Wikipedia', url: `https://en.wikipedia.org/wiki/${encodeURIComponent(topic.replace(/\s/g, '_'))}` },
      { title: 'OpenStax', url: 'https://openstax.org' },
      { title: 'Khan Academy', url: 'https://khanacademy.org' },
    ],
    keyTakeaways: [
      `${topic} requires a solid understanding of foundational ${subject} concepts`,
      `Time complexity and efficiency are critical considerations at the ${difficulty.toLowerCase()} level`,
      `Practice with varied examples builds lasting comprehension and problem-solving skills`,
      `Real-world applications connect abstract concepts to tangible outcomes`,
    ],
  };
}

export function buildQuizQuestions(topic: string): QuizQuestion[] {
  return [
    {
      question: `What is the primary purpose of ${topic}?`,
      options: ['Random search', 'Efficient structured search', 'Linear traversal', 'Hash mapping'],
      correctAnswer: 'Efficient structured search',
      explanation: `${topic} is designed for efficient, structured problem-solving rather than brute-force approaches.`,
    },
    {
      question: `What time complexity is typically associated with ${topic}?`,
      options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
      correctAnswer: 'O(log n)',
      explanation: 'The divide-and-conquer approach yields logarithmic time complexity in typical implementations.',
    },
    {
      question: `Which prerequisite is essential for ${topic}?`,
      options: ['Unsorted data', 'Sorted/structured data', 'Random data', 'No prerequisites'],
      correctAnswer: 'Sorted/structured data',
      explanation: 'Most implementations require data to be sorted or properly structured for correctness.',
    },
    {
      question: `What strategy does ${topic} primarily use?`,
      options: ['Greedy', 'Divide and Conquer', 'Dynamic Programming', 'Backtracking'],
      correctAnswer: 'Divide and Conquer',
      explanation: 'The divide-and-conquer paradigm is the hallmark strategy for this approach.',
    },
    {
      question: `In real-world applications, ${topic} is commonly used in:`,
      options: ['Image editing', 'Database indexing & search', 'Video compression', 'Network routing only'],
      correctAnswer: 'Database indexing & search',
      explanation: 'Search and indexing systems heavily rely on these algorithmic principles.',
    },
  ];
}

export { delay };
