import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Main from "../page/main";
import Header from "../component/header";
import { AppProvider, useAppContext } from "./Context"; // Импортируем провайдер и хук
import Footer from "../component/footer";
import CookieConsent from "../component/cookie";
import Restaurant from "../page/restaurant";
import Playgrounds from "../page/playgrounds";
import Playroom from "../page/playroom";
import OutdoorSwimming from "../page/outdoor_swimming";
import Politika from "../page/politika";
import DataCollection from "../page/data_collection";
import PravilaPrebyvaniya from "../page/pravila_prebyvaniya";
import ScrollToTop from "../modules/scrolToTop";
import RentList from "../page/rentList";
import RentCertain from "../page/rentCertain";
import HouseComplex from "../page/houseComplex";
import InteraktivMap from "../page/interaktivMap";
import ProtectedRoute from "../modules/protectRoute";
import AdminPanel from "../page/adminPanel";
import Login from "../component/login";
import NotFound from "../page/not_found";
import NewYearDecor from "../component/newyear";

function Basa({ children }) {
    const { someState, setSomeState } = useAppContext(); // Используем контекст

    return (
        <ScrollToTop>
            <NewYearDecor />
            <Header />
            {/* Передаем someState и setSomeState в дочерние компоненты через контекст */}
            {children}
            <CookieConsent />
            <Footer />
        </ScrollToTop>
    );
}

export function AppRouste() {
    const router = createBrowserRouter([{
        errorElement: <></>, // скрываем стандартный экран ошибки React Router
        children: [
        {
            path: "/",
            element: (
                <Basa>
                    <Main />
                </Basa>
            ),
        },
        {
            path: "/restaurant",
            element: (
                <Basa>
                    <Restaurant />
                </Basa>
            ),
        },
        {
            path: "/playgrounds",
            element: (
                <Basa>
                    <Playgrounds />
                </Basa>
            ),
        },
        {
            path: "/playroom",
            element: (
                <Basa>
                    <Playroom />
                </Basa>
            ),
        },
        {
            path: "/outdoor_swimming",
            element: (
                <Basa>
                    <OutdoorSwimming />
                </Basa>
            ),
        },
        {
            path: "/politika",
            element: (
                <Basa>
                    <Politika />
                </Basa>
            ),
        },
        {
            path: "/data_collection",
            element: (
                <Basa>
                    <DataCollection />
                </Basa>
            ),
        },
        {
            path: "/pravila_prebyvaniya",
            element: (
                <Basa>
                    <PravilaPrebyvaniya />
                </Basa>
            ),
        },
        {
            path: "/rent/:categor",
            element: (
                <Basa>
                    <RentList />
                </Basa>
            ),
        },
        {
            path: "/rent/:categor/:type/:id",
            element: (
                <Basa>
                    <RentCertain />
                </Basa>
            ),
        },
        {
            path: "/rent/house_complex",
            element: (
                <Basa>
                    <HouseComplex />
                </Basa>
            ),
        },
        {
            path: "/interact_carta",
            element: (
                <Basa>
                    <InteraktivMap />
                </Basa>
            ),
        },
        {
            path: "/login",
            element: (
                <ProtectedRoute>
                    <Basa>
                        <AdminPanel />
                    </Basa>
                </ProtectedRoute>
            ),
        },
        {
            path: "/admin",
            element: (
                <>
                    {/* <ProtectedRoute>
                    <Basa>
                        <AdminPanel />
                    </Basa>
                </ProtectedRoute> */}

                    <AdminPanel />
                </>
            ),
        },
        // Добавляем маршрут для 404 - ДОЛЖЕН БЫТЬ ПОСЛЕДНИМ
        {
            path: "*",
            element: (
                <Basa>
                    <NotFound />
                </Basa>
            ),
        },
        ],
    }]);

    return (
        <AppProvider>
            <RouterProvider router={router} />
        </AppProvider>
    );
}
