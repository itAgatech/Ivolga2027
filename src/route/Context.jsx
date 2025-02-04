import React, { createContext, useContext, useState } from 'react';

// Создаем контекст
const AppContext = createContext();

// Создаем провайдер контекста
export const AppProvider = ({ children }) => {
    const [modalShow, setModalShow] = useState(false);
    const [formTheme, setFormTheme] = useState('');
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    return (
        <AppContext.Provider value={{ formTheme, setFormTheme, modalShow, setModalShow, mousePosition, setMousePosition }}>
            {children}
        </AppContext.Provider>
    );
};

// Создаем хук для использования контекста
export const useAppContext = () => {
    return useContext(AppContext);
};
