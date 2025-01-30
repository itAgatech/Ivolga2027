import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Main from "../page/main";
import Header from "../component/header";
import { AppProvider, useAppContext } from './Context'; // Импортируем провайдер и хук
import Footer from "../component/footer";

function Basa({ children }) {
    const { someState, setSomeState } = useAppContext(); // Используем контекст

    return (
        <>
            <Header />
            {/* Передаем someState и setSomeState в дочерние компоненты через контекст */}
            { children }
            <Footer/>
        </>
    );
}

export function AppRouste() {
    const router = createBrowserRouter([
        {
            path: "/",
            element: (
                <Basa>
                    <Main />
                </Basa>
            ),
        },
    ]);

    return (
        <AppProvider>
            <RouterProvider router={router} />
        </AppProvider>
    );
}
