
export const resumeAnalysisSchema = {

    type: 'object',

    properties: {

        summary: {
            type: 'string',
            description: 'A concise professional summary of the candidate'
        },

        technicalSkills: {
            type: 'array',
            items: { type: 'string' }
        },
        requiredSkills: {
    type: 'array',
    items: { type: 'string' },
    description: 'Mandatory technical skills explicitly required by the job description'
},

        softSkills: {
            type: 'array',
            items: { type: 'string' }
        },

        education: {
            type: 'array',
            items: { type: 'string' }
        },

        experience: {
            type: 'array',
            items: { type: 'string' }
        },

        projects: {
            type: 'array',
            items: { type: 'string' }
        },

        matchingSkills: {
            type: 'array',
            items: { type: 'string' }
        },

        missingSkills: {
            type: 'array',
            items: { type: 'string' }
        },

        strengths: {
            type: 'array',
            items: { type: 'string' }
        },

        weaknesses: {
            type: 'array',
            items: { type: 'string' }
        },

        recommendations: {
            type: 'array',
            items: { type: 'string' }
        },
        interviewQuestions: {

    type: 'array',

    minItems: 8,
    maxItems: 8,

    items: {

        type: 'object',

        properties: {

            category: {
                type: 'string',
                enum: [
                    'technical',
                    'project-based',
                    'skill-gap',
                    'behavioral'
                ]
            },

            difficulty: {
                type: 'string',
                enum: [
                    'easy',
                    'medium',
                    'hard'
                ]
            },

            question: {
                type: 'string'
            },

            suggestedAnswer: {
                type: 'string'
            }

        },

        required: [
            'category',
            'difficulty',
            'question',
            'suggestedAnswer'
        ],

        additionalProperties: false

    }
}

    },

 required: [
    'summary',
    'technicalSkills',
    'requiredSkills',
    'softSkills',
    'education',
    'experience',
    'projects',
    'matchingSkills',
    'missingSkills',
    'strengths',
    'weaknesses',
    'recommendations',
    'interviewQuestions'
],
    additionalProperties: false
};
