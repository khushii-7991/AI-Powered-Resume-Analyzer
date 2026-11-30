import Practice from '../models/Practice.js';

export async function createPractice(req, res, next) {

    try {

        const { name, skill } = req.body ?? {};

        if (
            typeof name !== 'string' ||
            typeof skill !== 'string' ||
            !name.trim() ||
            !skill.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: 'Valid name and skill are required'
            });
        }

        const document = await Practice.create({
            name,
            skill
        });

        res.status(201).json({
            success: true,
            data: document
        });

    } catch (error) {
        next(error);
    }
}


// Read controller

export async function getPractices(req, res, next) {

    try {

        const documents = await Practice.find();

        res.status(200).json({
            success: true,
            count: documents.length,
            data: documents
        });

    } catch (error) {
        next(error);
    }
}

export async function updatePractice(req, res, next) {

    try {

        const { id } = req.params;
        const { skill } = req.body ?? {};

        if (!/^[a-fA-F0-9]{24}$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid document ID'
            });
        }

        if (typeof skill !== 'string' || !skill.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Valid skill is required'
            });
        }

        const document = await Practice.findByIdAndUpdate(
            id,
            { skill: skill.trim() },
            {
                returnDocument: 'after',
                runValidators: true
            }
        );

        if (!document) {
            return res.status(404).json({
                success: false,
                message: 'Document not found'
            });
        }

        res.status(200).json({
            success: true,
            data: document
        });

    } catch (error) {
        next(error);
    }
}


export async function deletePractice(req, res, next) {

    try {

        const { id } = req.params;

        if (!/^[a-fA-F0-9]{24}$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid document ID'
            });
        }

        const document = await Practice.findByIdAndDelete(id);

        if (!document) {
            return res.status(404).json({
                success: false,
                message: 'Document not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Document deleted successfully'
        });

    } catch (error) {
        next(error);
    }
}