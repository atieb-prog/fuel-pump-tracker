import { createBrowserRouter, Navigate } from "react-router-dom";
import RoutePath from "@routes/routes";
import DashboardPage from "@pages/dashboard/dashboardPage";
import MapViewPage from "@pages/mapview/mapViewPage";
import AnalyticsPage from "@pages/analytics/analyticsPage";
import LoginPage from "@pages/auth/loginPage";
import RolesPage from "@pages/roles/rolesPage";
import RoleFormPage from "@pages/roles/roleFormPage";
import UserPage from "@pages/user/userPage";
import StationPage from "@pages/station/stationPage";
import PageLayout from "@layouts/pageLayout";
import ProfilePage from "@pages/profile/profilePage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Navigate to={RoutePath.DASHBOARD} replace />,
    },
    {
        path: RoutePath.LOGIN,
        element: <LoginPage />,
    },
    {
        element: <PageLayout />,
        children: [
            {
                path: RoutePath.DASHBOARD,
                element: <DashboardPage />,
            },
            {
                path: RoutePath.MAP_VIEW,
                element: <MapViewPage />,
            },
            {
                path: RoutePath.ANALYTICS,
                element: <AnalyticsPage />,
            },
            {
                path: RoutePath.ROLES,
                element: <RolesPage />,
            },
            {
                path: RoutePath.ROLES_CREATE,
                element: <RoleFormPage />,
            },
            {
                path: RoutePath.ROLES_EDIT,
                element: <RoleFormPage />,
            },
            {
                path: RoutePath.STATIONS,
                element: <StationPage />,
            },
            {
                path: RoutePath.USERS,
                element: <UserPage />,
            },
            {
                path: RoutePath.PROFILE,
                element: <ProfilePage />,
            },
        ],
    },
    {
        path: "*",
        element: <Navigate to={RoutePath.LOGIN} replace />,
    },
]);

