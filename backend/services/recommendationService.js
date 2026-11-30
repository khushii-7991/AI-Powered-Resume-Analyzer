
const skillSuggestions = {

    'docker':
        'Containerize an existing application using Docker and Docker Compose.',

    'aws':
        'Learn AWS fundamentals and deploy a small application using an appropriate AWS service.',

    'kubernetes':
        'Learn Pods, Deployments and Services, then deploy a sample containerized application.',

    'typescript':
        'Convert an existing JavaScript project to TypeScript and practice interfaces and type safety.',

    'react':
        'Build a React application using components, hooks, routing and API integration.',

    'node.js':
        'Build a REST API using Node.js and Express with authentication and database integration.',

    'mongodb':
        'Build a CRUD application and practice MongoDB queries, schemas and indexes.',

    'git':
        'Practice branching, merging, resolving conflicts and maintaining a GitHub repository.'
};

function createSkillRecommendation(skill) {

    const action = Object.hasOwn(skillSuggestions, skill)
        ? skillSuggestions[skill]
        : `Study ${skill} fundamentals and build a small practical project demonstrating your understanding.`;

    return {
        category: 'skill-gap',
        priority: 'high',
        title: `Develop or demonstrate ${skill} skills`,
        reason: `${skill} is required by the target job but is not evidenced in your resume.`,
        action: action
    };
}

export function generateRecommendations(
    analysis,
    jobMatch
) {

    const skillGapRecommendations =
        jobMatch.missingSkills.map(skill =>
            createSkillRecommendation(skill)
        );

    const resumeRecommendations =
        analysis.recommendations.map(recommendation => ({
            category: 'resume-quality',
            priority: 'medium',
            title: 'Improve resume quality',
            reason: 'AI-generated feedback based on your resume and target job.',
            action: recommendation
        }));

    return [
        ...skillGapRecommendations,
        ...resumeRecommendations
    ];
}
