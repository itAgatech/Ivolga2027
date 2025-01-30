import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Main from "../page/main";


export function AppRouste(params) {
   

    const router = createBrowserRouter([
        {
            path: "/",
            element: (
                <>
                    <Main/>
                </>
            ),
        }
    ]);

    return <RouterProvider router={router} />;
}
