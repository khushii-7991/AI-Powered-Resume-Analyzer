import { PDFParse } from 'pdf-parse';

export async function extractPDFText(buffer) {

    const parser = new PDFParse({
        data: new Uint8Array(buffer)
    });

    try {

        const result = await parser.getText();

        return result.text.trim();

    } finally {

        await parser.destroy();

    }
}