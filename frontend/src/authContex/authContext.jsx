import { createContext, useContext, useState,
     useEffect, useCallback} from 'react';

const AuthContext = createContext(null);


export const AuthProvider = ({ children }) => {

    // States
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Get user profile
    const getProfile = useCallback(async (token) => {

        const response = await fetch('http://127.0.0.1:8000/api/profile/test/',
            {
                method: 'GET',
                headers: { Authorization: `Bearer ${token}`}
            });

        if (!response.ok) {
            throw new Error('Could not retrieve user profile');
        }

        const data = await response.json();

        setUser(data);
        return data;
    }, []);


    // Login
    const login = async (username, password) => {

        const response = await fetch('http://127.0.0.1:8000/api/login/test/',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username,
                    password
                })
            });

        if (!response.ok) {
            throw new Error('Login failed');
        }

        const data = await response.json();

        localStorage.setItem('access', data.access);
        localStorage.setItem('refresh', data.refresh);

        try {
            await getProfile(data.access);
        } catch (error) {
            localStorage.removeItem('access');
            localStorage.removeItem('refresh');
            throw error;
        }
    };


    // Logout
    const logout = () => {

        localStorage.removeItem('access');
        localStorage.removeItem('refresh');

        setUser(null);

    };


    // Initialize authentication
    useEffect(() => {

        const initializeAuth = async () => {

            const token = localStorage.getItem('access');

            try {

                if (token) {
                    await getProfile(token);
                }

            } catch (error) {

                localStorage.removeItem('access');
                localStorage.removeItem('refresh');
                setUser(null);

            } finally {

                setLoading(false);

            }
        };

        initializeAuth();

    }, [getProfile]);


    // Shared values and functions
    const value = {
        user,
        loading,
        login,
        logout,
        getProfile
    };


    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );

};


// Custom hook
export const useAuth = () => {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used inside AuthProvider');
    }

    return context;

};
