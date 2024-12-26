import { ReactElement } from 'react';
import { Navigate, Route, Routes } from 'react-router';
import { DefaultPage, Demo1DarkSidebarPage } from '@/pages/dashboards';
import {
  ProfileDefaultPage,
} from '@/pages/public-profile';

import { AuthPage } from '@/auth';
import { RequireAuth } from '@/auth/RequireAuth';
import { Demo8Layout } from '@/layouts/demo8';
import { ErrorsRouting } from '@/errors';
import {
  AuthenticationGetStartedPage
} from '@/pages/authentication';
import { Dashboard } from '@/proway/pages/Dashboard';
import Operation from '@/proway/pages/Operation';

const AppRoutes = (): ReactElement => {
  return (
    <Routes>
      <Route element={<RequireAuth />}>
        <Route element={<Demo8Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/operation" element={<Operation />} />
          <Route path="/drivers" element={<Dashboard />} />
          <Route path="/vehicles" element={<Dashboard />} />
          <Route path="/customers" element={<Dashboard />} />
          <Route path="/shipments" element={<Dashboard />} />
          <Route path="/settings" element={<Demo1DarkSidebarPage />} />
          <Route path="/" element={<ProfileDefaultPage />} />
          <Route path="/authentication/get-started" element={<AuthenticationGetStartedPage />} />
        </Route>
      </Route>
      <Route path="error/*" element={<ErrorsRouting />} />
      <Route path="auth/*" element={<AuthPage />} />
      <Route path="*" element={<Navigate to="/error/404" />} />
    </Routes>
  );
};

export { AppRoutes };
