import React, { createContext, useContext, useState } from 'react';

// Создаем контекст
const AppContext = createContext();

// Создаем провайдер контекста
export const AppProvider = ({ children }) => {
    const [someState, setSomeState] = useState(null);

    return (
        <AppContext.Provider value={{ someState, setSomeState }}>
            {children}
        </AppContext.Provider>
    );
};

// Создаем хук для использования контекста
export const useAppContext = () => {
    return useContext(AppContext);
};
