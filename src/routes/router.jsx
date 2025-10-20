import { createBrowserRouter } from "react-router";
import HomeLayout from "../layout/HomeLayout";
import Home from "../pages/Home";
import CategoryNews from "../pages/CategoryNews";
import Login from "../pages/Login";
import register from "../pages/register";
import AuthLayout from "../layout/AuthLayout";
import { Suspense } from "react";
import NewsDetails from "../pages/NewsDetails";
import PrivateRoute from "../provider/PrivateRoute";
import Loading from "../components/Loading";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: HomeLayout,
        children: [
            { path: '/', Component: Home },
            {
                path: '/category/:id',
                element: <CategoryNews />,
                loader: () => fetch('/news.json'),
                hydrateFallbackElement: <Loading />

            },
        ]
    },
    {
        path: "/auth",
        element: <AuthLayout />,
        children: [
            {
                path: "/auth/login",
                Component: Login,
            },
            {
                path: "/auth/register",
                Component: register,
            },

        ]
    },
    {
        path: "/news-details/:id",
        element: <PrivateRoute>
            <NewsDetails></NewsDetails>
        </PrivateRoute>,
        loader: () => fetch('/news.json'),
        hydrateFallbackElement: <Loading />
    },
    { path: "/auth", element: <h1>new layout</h1> },

])