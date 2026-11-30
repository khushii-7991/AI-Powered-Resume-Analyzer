
import {
    resumeAnalysisSchema
} from '../schemas/resumeAnalysisSchema.js';

function createValidationError() {

    const error = new Error(
        'AI returned an invalid analysis. Please try again.'
    );

    error.status = 502;
    error.code = 'INVALID_AI_RESPONSE';

    return error;
}

function isValidInterviewQuestion(item) {

    if (
        !item ||
        typeof item !== 'object' ||
        Array.isArray(item)
    ) {
        return false;
    }

    const validCategories = [
        'technical',
        'project-based',
        'skill-gap',
        'behavioral'
    ];

    const validDifficulties = [
        'easy',
        'medium',
        'hard'
    ];

    return (

        validCategories.includes(item.category) &&

        validDifficulties.includes(item.difficulty) &&

        typeof item.question === 'string' &&

        item.question.trim().length > 0 &&

        typeof item.suggestedAnswer === 'string' &&

        item.suggestedAnswer.trim().length > 0 &&

        Object.keys(item).length === 4

    );

}

export function validateAnalysis(rawResponse) {

    let analysis;

    // 1. Parse JSON
    try {

        analysis = JSON.parse(rawResponse);

    } catch (error) {

        throw createValidationError();

    }

    // 2. Check whether the result is an object
    if (
        !analysis ||
        typeof analysis !== 'object' ||
        Array.isArray(analysis)
    ) {
        throw createValidationError();
    }

    // 3. Validate required fields
    for (const field of resumeAnalysisSchema.required) {

        if (!Object.hasOwn(analysis, field)) {
            throw createValidationError();
        }

        const expected =
            resumeAnalysisSchema.properties[field];

        const value = analysis[field];

        // Validate string fields
        if (expected.type === 'string') {

            if (
                typeof value !== 'string' ||
                !value.trim()
            ) {
                throw createValidationError();
            }

        }

        // Validate arrays of strings
       if (expected.type === 'array') {

    if (!Array.isArray(value)) {
        throw createValidationError();
    }

    if (field === 'interviewQuestions') {

        if (
            value.length !== 8 ||
            !value.every(isValidInterviewQuestion)
        ) {
            throw createValidationError();
        }

    } else {

        if (
            !value.every(item =>
                typeof item === 'string' &&
                item.trim().length > 0
            )
        ) {
            throw createValidationError();
        }

    }
}
    }

    // 4. Reject unexpected fields
    for (const field of Object.keys(analysis)) {

        if (
            !Object.hasOwn(
                resumeAnalysisSchema.properties,
                field
            )
        ) {
            throw createValidationError();
        }
    }

    // 5. Return validated object
    return analysis;
}
