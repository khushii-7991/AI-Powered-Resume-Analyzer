
import ai from '../config/gemini.js';

export async function generateAIResponse(
    prompt,
    systemInstruction = 'You are a helpful assistant.',
    schema = null
) {

    try {

        const response = await ai.models.generateContent({

            model: process.env.GEMINI_MODEL,

            contents: prompt,

            config: {

                systemInstruction: systemInstruction,

                ...(schema && {
                    responseMimeType: 'application/json',
                    responseJsonSchema: schema
                })

            }

        });

        const text = response.text;

        if (!text?.trim()) {
            throw new Error('Gemini returned no text');
        }

        return text;

    } catch (error) {

      console.error('Gemini error details:', {
    status: error.status,
    name: error.name,
    model: process.env.GEMINI_MODEL
});

        const aiError = new Error(
            'AI analysis failed. Please try again.'
        );

        aiError.code = 'AI_GENERATION_FAILED';
        aiError.status = 502;

        if ([429, 503].includes(Number(error.status))) {

            aiError.message =
                'AI service is temporarily unavailable. Please try again later.';

            aiError.status = 503;
        }

        throw aiError;
    }
}
