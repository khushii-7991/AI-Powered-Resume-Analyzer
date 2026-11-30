import {
    createContext,
    useContext,
    useState,
    useEffect
} from 'react';

import {
    loginRequest,
    getCurrentUser,
    logoutRequest
} from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    const [sessionError, setSessionError] = useState('');

    // Remaining code will be added here.
    useEffect(() => {

    let active = true;

    async function restoreSession() {

        try {

            const response = await getCurrentUser();

            if (active) {
                setUser(response.data);
            }

        } catch (error) {

            if (active) {

                setUser(null);

                if (error.response?.status !== 401) {
                    setSessionError(
                        'Unable to verify your session. Please refresh and try again.'
                    );
                }
            }

        } finally {

            if (active) {
                setLoading(false);
            }
        }
    }

    restoreSession();

    return () => {
        active = false;
    };

}, []);
async function login(credentials) {

    const response = await loginRequest(credentials);

    setUser(response.data);

    setSessionError('');

    return response;
}

async function logout() {

    await logoutRequest();

    setUser(null);

    setSessionError('');
}

useEffect(() => {

    if (!user) return;

    let active = true;

    async function checkSession() {

        try {

            await getCurrentUser();

        } catch (error) {

            if (
                active &&
                error.response?.status === 401
            ) {
                setUser(null);
            }
        }
    }

    const intervalId = setInterval(checkSession, 60000);

    window.addEventListener('focus', checkSession);

    return () => {
        active = false;
        clearInterval(intervalId);
        window.removeEventListener('focus', checkSession);
    };

}, [user]);


return (
    <AuthContext.Provider
        value={{
            user,
            loading,
            sessionError,
            login,
            logout
        }}
    >
        {children}
    </AuthContext.Provider>
);
}


export function useAuth() {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            'useAuth must be used inside AuthProvider'
        );
    }

    return context;
}