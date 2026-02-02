import { createContext, useContext, useState, ReactNode, useEffect } from 'react';


const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);


    useEffect(() => {
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = (email, password) => {

        let role = 'user';
        if (email.includes('manager')) role = 'manager';
        if (email.includes('admin')) role = 'admin';

        const newUser = {
            id: '1',
            name: email.split('@')[0].replace(/\./g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
            email,
            role,
            employeeId: `EMP${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
        };

        setUser(newUser);
        localStorage.setItem('currentUser', JSON.stringify(newUser));
    };

    const signup = (name, email, password) => {
        const newUser = {
            id: '1',
            name,
            email,
            role: 'user',
            employeeId: `EMP${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
        };

        setUser(newUser);
        localStorage.setItem('currentUser', JSON.stringify(newUser));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('currentUser');
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
