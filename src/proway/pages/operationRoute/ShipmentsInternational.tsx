import { BreadcrumbTypes } from "@/components";
import Operation from "../Operation";
import { NetworkUserTableTeamCrewPage } from "@/pages/network";


interface INavbarMenuItem {
    title: string;
    path: string;
}

interface INavbarMenuItems extends Array<INavbarMenuItem> { }

const routeConfig: BreadcrumbTypes = [
    {
        title: 'Operation',
        path: 'operation/order-processing/flash-route',
        active: false,

    },
    {
        title: 'shipments',
        path: '/operation/shipments/flash-route',
        active: true
    },
]

const dataItems: INavbarMenuItems = [
    {
        title: 'Flash Route',
        path: '/operation/shipments/flash-route',
    },
    {
        title: 'Batch Route',
        path: '/operation/shipments/batch-route',
    },
    {
        title: 'Domestic',
        path: '/operation/shipments/domestic',
    },
    {
        title: 'International',
        path: '/operation/shipments/international',
    },
];

const ShipmentsInternational = () => {
    return (
        <Operation
            pageTitle={"Shipments"}
            totalCount={25}
            breadcrumbRoutes={routeConfig}
            navRoutes={dataItems}
        >
            <NetworkUserTableTeamCrewPage />
        </Operation>
    )
}

export default ShipmentsInternational;