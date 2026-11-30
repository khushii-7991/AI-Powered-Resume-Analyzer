
import multer from 'multer';

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {

    const isPDF =
        file.mimetype === 'application/pdf' &&
        file.originalname.toLowerCase().endsWith('.pdf');

    if (!isPDF) {

        const error = new Error(
            'Only PDF files are allowed'
        );

        error.status = 415;
        error.code = 'INVALID_FILE_TYPE';

        return cb(error);
    }

    cb(null, true);
};

const upload = multer({

    storage: storage,

    fileFilter: fileFilter,

    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1,
        fields: 1,
        fieldSize: 20000,
        fieldNameSize: 100,
        parts: 3
    }

});

export const uploadResume = upload.single('resume');
