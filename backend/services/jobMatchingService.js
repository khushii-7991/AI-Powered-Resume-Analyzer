
const skillAliases = new Map([

    ['js', 'javascript'],
    ['ts', 'typescript'],

    ['react.js', 'react'],
    ['reactjs', 'react'],

    ['nodejs', 'node.js'],
    ['node js', 'node.js'],

    ['expressjs', 'express.js'],
    ['express', 'express.js'],

    ['mongo db', 'mongodb'],

    ['amazon web services', 'aws'],

    ['k8s', 'kubernetes']

]);

function normalizeSkill(skill) {

    const normalized = skill
        .trim()
        .toLowerCase()
        .replace(/\s+/g, ' ');

    return skillAliases.get(normalized) || normalized;
}

function createSkillSet(skills) {

    return new Set(
        skills
            .map(normalizeSkill)
            .filter(Boolean)
    );

}

export function calculateJobMatch(
    resumeSkills,
    requiredSkills
) {

    const resumeSkillSet = createSkillSet(resumeSkills);

    const requiredSkillSet = createSkillSet(requiredSkills);

    const matchingSkills = [];

    const missingSkills = [];

    for (const skill of requiredSkillSet) {

        if (resumeSkillSet.has(skill)) {

            matchingSkills.push(skill);

        } else {

            missingSkills.push(skill);

        }
    }

    const totalRequiredSkills = requiredSkillSet.size;

    const totalMatchingSkills = matchingSkills.length;

    const matchScore = totalRequiredSkills === 0
        ? null
        : Math.round(
            (totalMatchingSkills / totalRequiredSkills) * 100
        );

    return {
        matchScore,
        totalRequiredSkills,
        totalMatchingSkills,
        matchingSkills,
        missingSkills
    };
}
