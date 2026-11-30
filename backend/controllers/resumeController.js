
import {
    calculateJobMatch
} from '../services/jobMatchingService.js';

import {
    generateRecommendations
} from '../services/recommendationService.js';
import { extractPDFText } from '../services/pdfService.js';

import { generateAIResponse } from '../services/geminiService.js';

import {
    buildResumePrompt,
    resumeSystemInstruction
} from '../prompts/resumePrompt.js';

import {
    resumeAnalysisSchema
} from '../schemas/resumeAnalysisSchema.js';

import {
    validateAnalysis
} from '../Utils/validateAnalysis.js';

export async function handleResumeUpload(req, res, next) {

    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: 'Please upload a PDF resume'
        });
    }

    const pdfHeader = req.file.buffer
        .subarray(0, 5)
        .toString('ascii');

    if (pdfHeader !== '%PDF-') {
        return res.status(415).json({
            success: false,
            message: 'Invalid PDF file'
        });
    }

    const { jobDescription } = req.body ?? {};

    if (
        typeof jobDescription !== 'string' ||
        !jobDescription.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: 'Job description is required'
        });
    }

    const cleanJobDescription = jobDescription.trim();

    if (cleanJobDescription.length > 10000) {
        return res.status(400).json({
            success: false,
            message: 'Job description is too long'
        });
    }

    try {

        // 1. Extract resume text
        const resumeText = await extractPDFText(
            req.file.buffer
        );

        if (!resumeText || !/[\p{L}\p{N}]/u.test(resumeText)) {
            return res.status(422).json({
                success: false,
                message: 'No readable resume text found'
            });
        }

        if (resumeText.length > 30000) {
            return res.status(422).json({
                success: false,
                message: 'Resume text is too long'
            });
        }

        // 2. Build prompt
        const prompt = buildResumePrompt(
            resumeText,
            cleanJobDescription
        );

        // 3. Generate structured JSON text
        const rawAnalysis = await generateAIResponse(
            prompt,
            resumeSystemInstruction,
            resumeAnalysisSchema
        );

        // 4. Parse and validate AI response
        const analysis = validateAnalysis(rawAnalysis);

        const jobMatch = calculateJobMatch(
    analysis.technicalSkills,
    analysis.requiredSkills
);
        const improvementPlan = generateRecommendations(
    analysis,
    jobMatch
);
        // 5. Return structured object
       return res.status(200).json({
    success: true,
    message: 'Resume analyzed successfully',

    data: {
        analysis: {
            ...analysis,
            ...jobMatch,
             improvementPlan
        }
    }
});

    } catch (error) {

        next(error);

    }
}
