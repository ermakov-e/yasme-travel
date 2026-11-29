import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";

import { AuthPage } from "@pages/AuthPage";
import { GroupsPage } from "@pages/GroupsPage";
import { GroupPage } from "@pages/GroupPage";
import { AlbumPage } from "@pages/AlbumPage";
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
        ],
      },
    ],
  },
]);
