/* eslint-disable prettier/prettier */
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
import PlanBatchSummary from '@/proway/pages/OperationComponent/PlanBatchSummary';
import PlanBatchMap from '@/proway/pages/OperationComponent/PlanBatchMap';
import PlanBatchLogs from '@/proway/pages/OperationComponent/PlanBatchLogs';
import MappedOutBatchSummary from '@/proway/pages/OperationComponent/MappedOutBatchSummary';
import MappedOutBatchMap from '@/proway/pages/OperationComponent/MappedOutBatchMap';
import MappedOutBatchLogs from '@/proway/pages/OperationComponent/MappedOutBatchLogs';
import DomesticOrderDetail from '@/proway/pages/OperationComponent/DomesticOrderDetail';
import DomesticTrackingInfo from '@/proway/pages/OperationComponent/DomesticTrackingInfo';
import DomesticOrderLogs from '@/proway/pages/OperationComponent/DomesticOrderLogs';
import PlanDomesticSummary from '@/proway/pages/OperationComponent/PlanDomesticSummary';
import PlanDomesticMap from '@/proway/pages/OperationComponent/PlanDomesticMap';
import PlanDomesticLogs from '@/proway/pages/OperationComponent/PlanDomesticLogs';
import MappedoutDomesticSummary from '@/proway/pages/OperationComponent/MappedoutDomesticSummary';
import MappedOutDomesticMap from '@/proway/pages/OperationComponent/MappedOutDomesticMap';
import MappedOutDomesticLogs from '@/proway/pages/OperationComponent/MappedOutDomesticLogs';
import InternationalOrderDetail from '@/proway/pages/OperationComponent/InternationalOrderDetail';
import InternationalTrackingInfo from '@/proway/pages/OperationComponent/InternationalTrackingInfo';
import InternationalOrderLogs from '@/proway/pages/OperationComponent/InternationalOrderLogs';
import PlanInternationalSummary from '@/proway/pages/OperationComponent/PlanInternationalSummary';
import PlanInternationalMap from '@/proway/pages/OperationComponent/PlanInternationalMap';
import PlanInternationalLogs from '@/proway/pages/OperationComponent/PlanInternationalLogs';
import PlansInternational from '@/proway/pages/operationRoute/PlansInternational';
import MappedOutInternationalSummary from '@/proway/pages/OperationComponent/MappedOutInternationalSummary';
import MappedOutInternationalMap from '@/proway/pages/OperationComponent/MappedOutInternationalMap';
import MappedOutInternationalLogs from '@/proway/pages/OperationComponent/MappedOutInternationalLogs';
import ShipmentsPreShipment from '@/proway/pages/ShipmentsPreShipment';
import ShipmentsInTransit from '@/proway/pages/ShipmentsInTransit';
import ShipmentsDelivery from '@/proway/pages/ShipmentsDelivery';
import ShipmentsPostDelivery from '@/proway/pages/ShipmentsPostDelivery';
import ShipmentsRecords from '@/proway/pages/ShipmentsRecords';
import PreShipmentOrderHistory from '@/proway/pages/ShipmentComponent/PreShipmentOrderHistory';
import PreShipmentLogs from '@/proway/pages/ShipmentComponent/PreShipmentLogs';
import PreShipmentOrderSummary from '@/proway/pages/ShipmentComponent/PreShipmentOrderSummary';
import ShipmentInTransitOrderSummary from '@/proway/pages/ShipmentComponent/ShipmentInTransitOrderSummary';
import ShipmentInTransitOrderHistory from '@/proway/pages/ShipmentComponent/ShipmentInTransitOrderHistory';
import ShipmentInTransitLogs from '@/proway/pages/ShipmentComponent/ShipmentInTransitLogs';
import ShipmentDeliveryOrderSummary from '@/proway/pages/ShipmentComponent/ShipmentDeliveryOrderSummary';
import ShipmentDeliveryOrderHistory from '@/proway/pages/ShipmentComponent/ShipmentDeliveryOrderHistory';
import ShipmentDeliveryLogs from '@/proway/pages/ShipmentComponent/ShipmentDeliveryLogs';
import ShipmentPostDeliveryOrderSummary from '@/proway/pages/ShipmentComponent/ShipmentPostDeliveryOrderSummary';
import ShipmentPostDeliveryOrderHistory from '@/proway/pages/ShipmentComponent/ShipmentPostDeliveryOrderHistory';
import ShipmentPostDeliveryLogs from '@/proway/pages/ShipmentComponent/ShipmentPostDeliveryLogs';
import ShipmentRecordsOrderSummary from '@/proway/pages/ShipmentComponent/ShipmentRecordsOrderSummary';
import ShipmentRecordsHistory from '@/proway/pages/ShipmentComponent/ShipmentRecordsHistory';
import ShipmentRecordsLogs from '@/proway/pages/ShipmentComponent/ShipmentRecordsLogs';
import Vehicles from '@/proway/pages/Vehicles';
import Customers from '@/proway/pages/Customers';
import CustomerList from '@/proway/pages/CustomerList';
import CustomerOtpList from '@/proway/pages/CustomerOtpList';
import CustomerViewDetails from '@/proway/pages/CustomerViewDetails';
import Drivers from '@/proway/pages/Drivers';
import DriverProfileDetails from '@/proway/pages/DriverComponent/DriverProfileDetails';
import DriverDomestic from '@/proway/pages/DriverComponent/DriverDomestic';
import DriverFlashRoute from '@/proway/pages/DriverComponent/DriverFlashRoute';
import DriverBatchRoute from '@/proway/pages/DriverComponent/DriverBatchRoute';
import DriverVehicleInfo from '@/proway/pages/DriverComponent/DriverVehicle/DriverVehicleInfo';
import DriverVehicleNotes from '@/proway/pages/DriverComponent/DriverVehicle/DriverVehicleNotes';
import DriverLocation from '@/proway/pages/DriverComponent/DriverLocation';
import DriverEarning from '@/proway/pages/DriverComponent/DriverEarning';
import DriverReview from '@/proway/pages/DriverComponent/DriverReview';
import DriverKYC from '@/proway/pages/DriverComponent/DriverKYC';
import SettingUser from '@/proway/pages/Setting/SettingUser';
import SettingUserDetails from '@/proway/pages/Setting/SettingUserDetails';
import SettingUserRoles from '@/proway/pages/Setting/SettingUserRoles';
import SettingShipmentStage from '@/proway/pages/Setting/SettingShipmentStage';
import SettingLocationCountry from '@/proway/pages/Setting/SettingLocationCountry';
import SettingProfile from '@/proway/pages/Setting/SettingProfile';
import SettingLocationCity from '@/proway/pages/Setting/SettingLocationCity';
import SettingLocationGovernorate from '@/proway/pages/Setting/SettingLocationGovernorate';
import SettingAutomationRules from '@/proway/pages/Setting/SettingAutomationRules';
import DashboardComponent from '@/proway/pages/DashboardComponent';
import DashboardCalculator from '@/proway/pages/DashboardPages/DashboardCalculator';
import DashboardOperations from '@/proway/pages/DashboardPages/DashboardOperations';
import DashboardEarning from '@/proway/pages/DashboardPages/DashboardEarning';
import DashboardOrders from '@/proway/pages/DashboardPages/DashboardOrders';
import DashboardAwaitingResolution from '@/proway/pages/DashboardPages/DashboardAwaitingResolution';

const AppRoutes = (): ReactElement => {
  return (
    <Routes>
      <Route element={<RequireAuth />}>
        <Route element={<Demo8Layout />}>
          <Route path="/" element={<DashboardComponent />} />
          <Route path="/dashboard/calculations" element={<DashboardCalculator />} />
          <Route path="/dashboard/operations" element={<DashboardOperations />} />
          <Route path="/dashboard/earning" element={<DashboardEarning />} />
          <Route path="/dashboard/orders" element={<DashboardOrders />} />
          <Route path="/dashboard/awaiting-resolution" element={<DashboardAwaitingResolution />} />

          {/* <Route path="/operation" element={<Operation />} /> */}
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
          <Route path="/operation/order-processing/domestic/order-details/:id/order-summary" element={<DomesticOrderDetail />} />
          <Route path="/operation/order-processing/domestic/order-details/:id/tracking-info" element={<DomesticTrackingInfo />} />
          <Route path="/operation/order-processing/domestic/order-details/:id/logs" element={<DomesticOrderLogs />} />

          <Route path="/operation/order-processing/international" element={<International />} />
          <Route path="/operation/order-processing/international/order-details/:id/order-summary" element={<InternationalOrderDetail />} />
          <Route path="/operation/order-processing/international/order-details/:id/tracking-info" element={<InternationalTrackingInfo />} />
          <Route path="/operation/order-processing/international/order-details/:id/logs" element={<InternationalOrderLogs />} />

          <Route path="/operation/plotting" element={<OperationPlotting />} />
          <Route path="/operation/plotting/flash-route" element={<OperationPlotting />} />
          <Route path="/operation/plotting/batch-route" element={<PlottingBatch />} />
          <Route path="/operation/plotting/domestic" element={<PlottingDomestic />} />
          <Route path="/operation/plotting/international" element={<PlottingInternational />} />

          <Route path="/operation/plans" element={<OperationPlans />} />
          <Route path="/operation/plans/flash-route" element={<PlansFlashRoute />} />
          <Route path="/operation/plans/flash-route/order-details/:id/plans-summary" element={<PlanSummary />} />
          <Route path="/operation/plans/flash-route/order-details/:id/plans-map" element={<PlanMap />} />
          <Route path="/operation/plans/flash-route/order-details/:id/logs" element={<PlanLogs />} />

          <Route path="/operation/plans/batch-route" element={<PlansBatchRoute />} />
          <Route path="/operation/plans/batch-route/order-details/:id/plans-summary" element={<PlanBatchSummary />} />
          <Route path="/operation/plans/batch-route/order-details/:id/plans-map" element={<PlanBatchMap />} />
          <Route path="/operation/plans/batch-route/order-details/:id/logs" element={<PlanBatchLogs />} />

          <Route path="/operation/plans/domestic" element={<PlansDomestic />} />
          <Route path="/operation/plans/domestic/order-details/:id/plans-summary" element={<PlanDomesticSummary />} />
          <Route path="/operation/plans/domestic/order-details/:id/plans-map" element={<PlanDomesticMap />} />
          <Route path="/operation/plans/domestic/order-details/:id/logs" element={<PlanDomesticLogs />} />

          <Route path="/operation/plans/international" element={<PlansInternational />} />
          <Route path="/operation/plans/international/order-details/:id/plans-summary" element={<PlanInternationalSummary />} />
          <Route path="/operation/plans/international/order-details/:id/plans-map" element={<PlanInternationalMap />} />
          <Route path="/operation/plans/international/order-details/:id/logs" element={<PlanInternationalLogs />} />

          <Route path="/operation/mapped-out" element={<OperationMappedOut />} />
          <Route path="/operation/mapped-out/flash-route" element={<MappedOutFlash />} />
          <Route path="/operation/mapped-out/flash-route/order-details/:id/mapped-out-summary" element={<MappedoutSummary />} />
          <Route path="/operation/mapped-out/flash-route/order-details/:id/mapped-out-map" element={<MappedOutMap />} />
          <Route path="/operation/mapped-out/flash-route/order-details/:id/logs" element={<MappedOutLogs />} />

          <Route path="/operation/mapped-out/batch-route" element={<MappedOutBatch />} />
          <Route path="/operation/mapped-out/batch-route/order-details/:id/mapped-out-summary" element={<MappedOutBatchSummary />} />
          <Route path="/operation/mapped-out/batch-route/order-details/:id/mapped-out-map" element={<MappedOutBatchMap />} />
          <Route path="/operation/mapped-out/batch-route/order-details/:id/logs" element={<MappedOutBatchLogs />} />

          <Route path="/operation/mapped-out/domestic" element={<MappedOutDomestic />} />
          <Route path="/operation/mapped-out/domestic/order-details/:id/mapped-out-summary" element={<MappedoutDomesticSummary />} />
          <Route path="/operation/mapped-out/domestic/order-details/:id/mapped-out-map" element={<MappedOutDomesticMap />} />
          <Route path="/operation/mapped-out/domestic/order-details/:id/logs" element={<MappedOutDomesticLogs />} />

          <Route path="/operation/mapped-out/international" element={<MappedOutInternatinal />} />
          <Route path="/operation/mapped-out/international/order-details/:id/mapped-out-summary" element={<MappedOutInternationalSummary />} />
          <Route path="/operation/mapped-out/international/order-details/:id/mapped-out-map" element={<MappedOutInternationalMap />} />
          <Route path="/operation/mapped-out/international/order-details/:id/logs" element={<MappedOutInternationalLogs />} />
          {/* pending mapped-out/international */}

          <Route path="/operation/shipments" element={<OperationShipments />} />
          <Route path="/operation/shipments/flash-route" element={<ShipmentsFlash />} />
          <Route path="/operation/shipments/batch-route" element={<ShipmentsBatch />} />
          <Route path="/operation/shipments/domestic" element={<ShipmentsDomestic />} />
          <Route path="/operation/shipments/international" element={<ShipmentsInternational />} />

          {/* <Route path="/shipments" element={<OperationShipments />} /> */}
          <Route path="/shipments/pre-shipment" element={<ShipmentsPreShipment />} />
          <Route path="/shipments/pre-shipment/order-details/:id/order-summary" element={<PreShipmentOrderSummary />} />
          <Route path="/shipments/pre-shipment/order-details/:id/order-history" element={<PreShipmentOrderHistory />} />
          <Route path="/shipments/pre-shipment/order-details/:id/logs" element={<PreShipmentLogs />} />

          <Route path="/shipments/in-transit" element={<ShipmentsInTransit />} />
          <Route path="/shipments/in-transit/order-details/:id/order-summary" element={<ShipmentInTransitOrderSummary />} />
          <Route path="/shipments/in-transit/order-details/:id/order-history" element={<ShipmentInTransitOrderHistory />} />
          <Route path="/shipments/in-transit/order-details/:id/logs" element={<ShipmentInTransitLogs />} />

          <Route path="/shipments/delivery" element={<ShipmentsDelivery />} />
          <Route path="/shipments/delivery/order-details/:id/order-summary" element={<ShipmentDeliveryOrderSummary />} />
          <Route path="/shipments/delivery/order-details/:id/order-history" element={<ShipmentDeliveryOrderHistory />} />
          <Route path="/shipments/delivery/order-details/:id/logs" element={<ShipmentDeliveryLogs />} />

          <Route path="/shipments/post-delivery" element={<ShipmentsPostDelivery />} />
          <Route path="/shipments/post-delivery/order-details/:id/order-summary" element={<ShipmentPostDeliveryOrderSummary />} />
          <Route path="/shipments/post-delivery/order-details/:id/order-history" element={<ShipmentPostDeliveryOrderHistory />} />
          <Route path="/shipments/post-delivery/order-details/:id/logs" element={<ShipmentPostDeliveryLogs />} />

          <Route path="/shipments/records" element={<ShipmentsRecords />} />
          <Route path="/shipments/records/order-details/:id/order-summary" element={<ShipmentRecordsOrderSummary />} />
          <Route path="/shipments/records/order-details/:id/order-history" element={<ShipmentRecordsHistory />} />
          <Route path="/shipments/records/order-details/:id/logs" element={<ShipmentRecordsLogs />} />

          <Route path="/drivers" element={<Drivers />} />
          <Route path="/drivers/:id/profile-details" element={<DriverProfileDetails />} />
          <Route path="/drivers/:id/vehicle/info" element={<DriverVehicleInfo />} />
          <Route path="/drivers/:id/vehicle/notes" element={<DriverVehicleNotes />} />
          <Route path="/drivers/:id/reviews" element={<DriverReview />} />
          <Route path="/drivers/:id/kyc" element={<DriverKYC />} />
          <Route path="/drivers/:id/earning" element={<DriverEarning />} />
          <Route path="/drivers/:id/location" element={<DriverLocation />} />
          <Route path="/drivers/:id/flash-route" element={<DriverFlashRoute />} />
          <Route path="/drivers/:id/batch-route" element={<DriverBatchRoute />} />
          <Route path="/drivers/:id/domestic" element={<DriverDomestic />} />

          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/customers/customer-list" element={<CustomerList />} />
          <Route path="/customers/:id/customer-details" element={<CustomerViewDetails />} />
          <Route path="/customers/otp-list" element={<CustomerOtpList />} />
          {/* <Route path="/shipment" element={<Dashboard />} /> */}
          <Route path="/settings/users" element={<SettingUser />} />
          <Route path="/settings/user/:id" element={<SettingUserDetails />} />
          <Route path="/settings/user/addUser" element={<SettingUserDetails />} />
          <Route path="/settings/roles" element={<SettingUserRoles />} />
          <Route path="/settings/locations" element={<SettingLocationCountry />} />
          <Route path="/settings/locations/country" element={<SettingLocationCountry />} />
          <Route path="/settings/locations/governorate" element={<SettingLocationGovernorate />} />
          <Route path="/settings/locations/city" element={<SettingLocationCity />} />

          <Route path="/settings/profile" element={<SettingProfile />} />
          <Route path="/settings/shipment-stages" element={<SettingShipmentStage />} />
          <Route path="/settings/automation-rules" element={<SettingAutomationRules />} />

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
