import React, { createContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type AuthContextType = {
    userLoggedIn: boolean;
    setUserLoggedIn: (loggedIn: boolean) => void;
    loading: boolean;
};

export const AuthContext = createContext<AuthContextType>({
    userLoggedIn: false,
    setUserLoggedIn: () => { },
    loading: true,
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [userLoggedIn, setUserLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkUser = async () => {
            const usuario = await AsyncStorage.getItem("usuario");
            setUserLoggedIn(!!usuario);
            setLoading(false);
        };
        checkUser();
    }, []);

    return (
        <AuthContext.Provider value={{ userLoggedIn, setUserLoggedIn, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
