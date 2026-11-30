const mockAnalysis = [
  {
    id: 1,
    resumeName: 'Resume.pdf',
    jobRole: 'Software Developer',
    date: '2026-11-25',
    matchScore: 78,

    matchingSkills: [
      'JavaScript',
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'HTML',
      'CSS',
      'Git',
      'REST APIs'
    ],

    partialSkills: [
      'TypeScript',
      'Testing',
      'System Design'
    ],

    missingSkills: [
      'Docker',
      'AWS',
      'CI/CD'
    ],

    recommendations: [
      'Add measurable achievements to project descriptions.',
      'Learn Docker fundamentals.',
      'Improve backend testing knowledge.'
    ]
  },

  {
    id: 2,
    resumeName: 'BackendResume.pdf',
    jobRole: 'Backend Developer',
    date: '2026-11-24',
    matchScore: 65,

    matchingSkills: [
      'Node.js',
      'Express',
      'MongoDB'
    ],

    partialSkills: [
      'SQL',
      'Authentication'
    ],

    missingSkills: [
      'Redis',
      'Docker',
      'AWS'
    ],

    recommendations: [
      'Learn caching using Redis.',
      'Build a backend deployment project.'
    ]
  }
];

export default mockAnalysis;