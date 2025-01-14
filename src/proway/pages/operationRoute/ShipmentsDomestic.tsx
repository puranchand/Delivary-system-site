import { NetworkUserTableTeamCrewPage } from "@/pages/network/user-table/team-crew";
import React from "react";
import Operation from "../Operation";
import { NetworkSaasUsersPage } from "@/pages/network";
import { BreadcrumbTypes } from "@/components";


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

const ShipmentsDomestic = () => {
    return (
        <Operation
            pageTitle={"Shipments"}
            totalCount={25}
            breadcrumbRoutes={routeConfig}
            navRoutes={dataItems}
        >
            <NetworkSaasUsersPage />
        </Operation>
    )
}

export default ShipmentsDomestic;