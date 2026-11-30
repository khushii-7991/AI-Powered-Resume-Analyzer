const mockInterview = [
  {
    id: 1,
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the difference between props and state in React?',
    answer: 'Props are read-only inputs passed from a parent component. State is managed by a component and can change over time.'
  },
  {
    id: 2,
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a REST API?',
    answer: 'A REST API exposes resources through endpoints and uses HTTP methods such as GET, POST, PATCH and DELETE.'
  },
  {
    id: 3,
    category: 'Project',
    difficulty: 'Medium',
    question: 'Explain the architecture of your MERN stack project.',
    answer: 'Explain how React handles the UI, Express handles API requests, Node.js executes backend logic and MongoDB stores data.'
  },
  {
    id: 4,
    category: 'Project',
    difficulty: 'Medium',
    question: 'Why did you choose the Gemini API?',
    answer: 'Explain your reasons for selecting Gemini, including its language understanding, structured output and JavaScript integration capabilities.'
  },
  {
    id: 5,
    category: 'HR',
    difficulty: 'Easy',
    question: 'Tell me about yourself.',
    answer: 'Briefly introduce your education, technical skills, relevant projects and career goals.'
  },
  {
    id: 6,
    category: 'HR',
    difficulty: 'Easy',
    question: 'What are your strengths and weaknesses?',
    answer: 'Discuss genuine strengths with examples and explain how you are actively improving a weakness.'
  },
  {
    id: 7,
    category: 'Scenario',
    difficulty: 'Hard',
    question: 'How would you handle an invalid PDF upload?',
    answer: 'Validate file size and type, inspect and parse the file on the backend, handle parsing errors and return a meaningful error response.'
  },
  {
    id: 8,
    category: 'Scenario',
    difficulty: 'Hard',
    question: 'What would you do if the Gemini API stopped responding?',
    answer: 'Handle timeouts, display a meaningful error, use limited retries for transient failures and avoid storing invalid results.'
  }
];

export default mockInterview;