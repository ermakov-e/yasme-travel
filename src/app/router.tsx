import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";

import { AuthPage } from "@pages/AuthPage";
import { GroupsPage } from "@pages/GroupsPage";
import { GroupPage } from "@pages/GroupPage";
import { AlbumPage } from "@pages/AlbumPage";
import { FriendsPage } from "@pages/FriendsPage";
import { SettingsPage } from "@pages/SettingsPage";
import { Layout } from "@app/layouts/Layout";
import { AuthGuard, GuestGuard } from "@app/providers";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/auth" replace />,
  },
  {
    path: "/auth",
    element: (
      <GuestGuard>
        <AuthPage />
      </GuestGuard>
    ),
  },
  {
    element: <AuthGuard />,
    children: [
      {
        element: (
          <Layout>
            <Outlet />
          </Layout>
        ),
        children: [
          {
            path: "/groups",
            element: <GroupsPage />,
          },
          {
            path: "/groups/:id",
            element: <GroupPage />,
          },
          {
            path: "/groups/:id/albums/:albumId",
            element: <AlbumPage />,
          },
          {
            path: "/friends",
            element: <FriendsPage />,
          },
          {
            path: "/settings",
            element: <SettingsPage />,
          },
        ],
      },
    ],
  },
  {
    // Неизвестный путь → список историй (гвард сам отправит на /auth без входа)
    path: "*",
    element: <Navigate to="/groups" replace />,
  },
]);
