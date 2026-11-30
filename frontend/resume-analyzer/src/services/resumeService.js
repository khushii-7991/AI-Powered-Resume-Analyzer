import api from './api';

export async function analyzeResume(formData) {

    const response = await api.post(
        '/resume/upload',
        formData,
        {
            timeout: 120000
        }
    );

    return response.data;
}