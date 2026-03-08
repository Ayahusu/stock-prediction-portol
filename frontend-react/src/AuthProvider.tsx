import { createContext, useState } from "react";
import type { ReactNode } from "react";

type AuthContextType = {
    isLoggedIn: boolean;
    setLoggedIn: (value: boolean) => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);

type AuthProviderProps = {
    children: ReactNode;
};

const AuthProvider = ({ children }: AuthProviderProps) => {
    const [isLoggedIn, setLoggedIn] = useState<boolean>(
        !!localStorage.getItem("accessToken")
    );

    return (
        <AuthContext.Provider value={{ isLoggedIn, setLoggedIn }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;