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
import MappedOutFlash from '@/proway/pages/operationRoute/MappedOutFlash';
import MappedOutBatch from '@/proway/pages/operationRoute/MappedOutBatch';
import MappedOutDomestic from '@/proway/pages/operationRoute/MappedOutDomestic';
import MappedOutInternatinal from '@/proway/pages/operationRoute/MappedOutInternatinal';
import PlansFlashRoute from '@/proway/pages/operationRoute/PlansFlashRoute';
import PlansBatchRoute from '@/proway/pages/operationRoute/PlansBatchRoute';
import PlansDomestic from '@/proway/pages/operationRoute/PlansDomestic';
import PlansInternational from '@/proway/pages/operationRoute/PlansInternational';
import ShipmentsFlash from '@/proway/pages/operationRoute/ShipmentsFlash';
import ShipmentsBatch from '@/proway/pages/operationRoute/ShipmentsBatch';
import ShipmentsDomestic from '@/proway/pages/operationRoute/ShipmentsDomestic';
import ShipmentsInternational from '@/proway/pages/operationRoute/ShipmentsInternational';
import BatchOrderDetail from '@/proway/pages/OperationComponent/BatchOrderDetail';
import BatchOrderTrackingInfo from '@/proway/pages/OperationComponent/BatchOrderTrackingInfo';
import BatchOrderLogs from '@/proway/pages/OperationComponent/BatchOrderLogs';
import MappedoutSummary from '@/proway/pages/OperationComponent/MappedoutSummary';
import MappedOutMap from '@/proway/pages/OperationComponent/MappedOutMap';
import MappedOutLogs from '@/proway/pages/OperationComponent/MappedOutLogs';
import PlanSummary from '@/proway/pages/OperationComponent/PlanSummary';
import PlanMap from '@/proway/pages/OperationComponent/PlanMap';
import PlanLogs from '@/proway/pages/OperationComponent/PlanLogs';

const AppRoutes = (): ReactElement => {
  return (
    <Routes>
      <Route element={<RequireAuth />}>
        <Route element={<Demo8Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/operation" element={<Operation />} />
          <Route path="/operation/order-processing/flash-route" element={<FlashRoute />} />
          <Route path="/operation/order-processing/flash-route11" element={<FalshRouteNew />} />

          <Route path="/operation/order-processing/flash-route" element={<FlashRoute />} />
          <Route path="/operation/order-processing/flash-route/order-details/:id" element={<OperationOrderDetail />} />
          <Route path="/operation/order-processing/flash-route/order-details/:id/order-summary" element={<OperationOrderDetail />} />
          <Route path="/operation/order-processing/flash-route/order-details/:id/tracking-info" element={<OperationTrackingInfo />} />
          <Route path="/operation/order-processing/flash-route/order-details/:id/logs" element={<OperationOrderLogs />} />

          <Route path="/operation/order-processing/batch-route" element={<BatchRoute />} />
          <Route path="/operation/order-processing/batch-route/order-details/:id" element={<BatchOrderDetail />} />
          <Route path="/operation/order-processing/batch-route/order-details/:id/order-summary" element={<BatchOrderDetail />} />
          <Route path="/operation/order-processing/batch-route/order-details/:id/tracking-info" element={<BatchOrderTrackingInfo />} />
          <Route path="/operation/order-processing/batch-route/order-details/:id/logs" element={<BatchOrderLogs />} />

          <Route path="/operation/order-processing/domestic" element={<Domestic />} />
          <Route path="/operation/order-processing/international" element={<International />} />

          <Route path="/operation/plotting" element={<OperationPlotting />} />
          <Route path="/operation/plotting/flash-route" element={<OperationPlotting />} />
          {/* <Route path="/operation/plotting/order-details/:id" element={<OperationOrderDetail />} />
          <Route path="/operation/plotting/order-details/:id/order-summary" element={<OperationOrderDetail />} />
          <Route path="/operation/plotting/order-details/:id/tracking-info" element={<OperationTrackingInfo />} />
          <Route path="/operation/plotting/order-details/:id/logs" element={<OperationOrderLogs />} /> */}
          <Route path="/operation/plotting/batch-route" element={<PlottingBatch />} />
          <Route path="/operation/plotting/domestic" element={<PlottingDomestic />} />
          <Route path="/operation/plotting/international" element={<PlottingInternational />} />

          <Route path="/operation/plans" element={<OperationPlans />} />
          <Route path="/operation/plans/flash-route" element={<PlansFlashRoute />} />

          <Route path="/operation/plans/flash-route/order-details/:id/plans-summary" element={<PlanSummary />} />
          <Route path="/operation/plans/flash-route/order-details/:id/plans-map" element={<PlanMap />} />
          <Route path="/operation/plans/flash-route/order-details/:id/logs" element={<PlanLogs />} />

          <Route path="/operation/plans/batch-route" element={<PlansBatchRoute />} />
          <Route path="/operation/plans/domestic" element={<PlansDomestic />} />
          <Route path="/operation/plans/international" element={<PlansInternational />} />

          <Route path="/operation/mapped-out" element={<OperationMappedOut />} />
          <Route path="/operation/mapped-out/flash-route" element={<MappedOutFlash />} />

          <Route path="/operation/mapped-out/flash-route/order-details/:id/mapped-out-summary" element={<MappedoutSummary />} />
          <Route path="/operation/mapped-out/flash-route/order-details/:id/mapped-out-map" element={<MappedOutMap />} />
          <Route path="/operation/mapped-out/flash-route/order-details/:id/logs" element={<MappedOutLogs />} />
          <Route path="/operation/mapped-out/batch-route" element={<MappedOutBatch />} />
          <Route path="/operation/mapped-out/domestic" element={<MappedOutDomestic />} />
          <Route path="/operation/mapped-out/international" element={<MappedOutInternatinal />} />

          <Route path="/operation/shipments" element={<OperationShipments />} />
          <Route path="/operation/shipments/flash-route" element={<ShipmentsFlash />} />
          <Route path="/operation/shipments/batch-route" element={<ShipmentsBatch />} />
          <Route path="/operation/shipments/domestic" element={<ShipmentsDomestic />} />
          <Route path="/operation/shipments/international" element={<ShipmentsInternational />} />

          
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
