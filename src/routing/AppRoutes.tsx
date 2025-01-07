/* eslint-disable prettier/prettier */
import { ReactElement } from 'react';
import { Navigate, Route, Routes } from 'react-router';
import { Demo1DarkSidebarPage } from '@/pages/dashboards';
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
import OperationPlotting from '@/proway/pages/OperationPlotting';
import OperationPlans from '@/proway/pages/OperationPlans';
import OperationMappedOut from '@/proway/pages/OperationMappedOut';
import OperationShipments from '@/proway/pages/OperationShipments';
import FlashRoute from '@/proway/pages/operationRoute/FlashRoute';
import BatchRoute from '@/proway/pages/operationRoute/BatchRoute';
import Domestic from '@/proway/pages/operationRoute/Domestic';
import International from '@/proway/pages/operationRoute/International';
import OperationOrderDetail from '@/proway/pages/OperationComponent/OperationOrderDetail';
import FalshRouteNew from '@/proway/pages/operationRoute/FalshRouteNew';
import { AccountGetStartedContent, AccountGetStartedPage } from '@/pages/account/home/get-started';
import OperationOrderLogs from '@/proway/pages/OperationComponent/OperationOrderLogs';
import OperationTrackingInfo from '@/proway/pages/OperationComponent/OperationTrackingInfo';
import PlottingBatch from '@/proway/pages/operationRoute/PlottingBatch';
import PlottingDomestic from '@/proway/pages/operationRoute/PlottingDomestic';
import PlottingInternational from '@/proway/pages/operationRoute/PlottingInternational';

const AppRoutes = (): ReactElement => {
  return (
    <Routes>
      <Route element={<RequireAuth />}>
        <Route element={<Demo8Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/operation" element={<Operation />} />
          <Route path="/operation/order-processing" element={<FlashRoute />} />
          <Route path="/operation/plotting" element={<OperationPlotting />} />
          <Route path="/operation/plotting/flash-route" element={<OperationPlotting />} />
          <Route path="/operation/plotting/order-details/:id" element={<OperationOrderDetail />} />
          <Route path="/operation/plotting/order-details/:id/order-summary" element={<OperationOrderDetail />} />
          <Route path="/operation/plotting/order-details/:id/tracking-info" element={<OperationTrackingInfo />} />
          <Route path="/operation/plotting/order-details/:id/logs" element={<OperationOrderLogs />} />
          <Route path="/operation/plotting/batch-route" element={<PlottingBatch />} />
          <Route path="/operation/plotting/domestic" element={<PlottingDomestic />} />
          <Route path="/operation/plotting/international" element={<PlottingInternational />} />
          <Route path="/operation/plans" element={<OperationPlans />} />
          <Route path="/operation/mapped-out" element={<OperationMappedOut />} />
          <Route path="/operation/shipments" element={<OperationShipments />} />
          <Route path="/operation/order-processing/flash-route11" element={<FalshRouteNew />} />
          <Route path="/operation/order-processing/flash-route" element={<FlashRoute />} />
          <Route path="/operation/order-processing/order-details/:id" element={<OperationOrderDetail />} />
          <Route path="/operation/order-processing/order-details/:id/order-summary" element={<OperationOrderDetail />} />
          <Route path="/operation/order-processing/order-details/:id/tracking-info" element={<OperationTrackingInfo />} />
          <Route path="/operation/order-processing/order-details/:id/logs" element={<OperationOrderLogs />} />
          <Route path="/operation/order-processing/batch-route" element={<BatchRoute />} />
          <Route path="/operation/order-processing/domestic" element={<Domestic />} />
          <Route path="/operation/order-processing/international" element={<International />} />
          <Route path="/drivers" element={<Dashboard />} />
          <Route path="/vehicles" element={<Dashboard />} />
          <Route path="/customers" element={<Dashboard />} />
          <Route path="/shipment" element={<Dashboard />} />
          <Route path="/settings" element={<Demo1DarkSidebarPage />} />
          <Route path="/" element={<ProfileDefaultPage />} />
          <Route path="/test" element={<AccountGetStartedPage />} />
          
          <Route path="/authentication/get-started" element={<AccountGetStartedContent />} />
        </Route>
      </Route>
      <Route path="error/*" element={<ErrorsRouting />} />
      <Route path="auth/*" element={<AuthPage />} />
      <Route path="*" element={<Navigate to="/error/404" />} />
    </Routes>
  );
};

export { AppRoutes };
