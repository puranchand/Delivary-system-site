import React from "react";
import Operation from "../Operation";
import { OperationTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationTable";
import { Container } from "@/components/container";
import { BreadcrumbTypes } from "@/components";
import UsersData from '@/proway/data/UserTableData.json';
import { Empty } from "@/pages/public-profile/empty";

interface INavbarMenuItem {
    title: string;
    path: string;
}

interface INavbarMenuItems extends Array<INavbarMenuItem> { }

const routeConfig: BreadcrumbTypes = [
    {
        title: 'Operation',
        path: '/operation/order-processing/flash-route',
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

const ShipmentsFlash = () => {
    
    return (
        <Operation 
            pageTitle={"Shipments"}
            totalCount={0} 
            breadcrumbRoutes={routeConfig} 
            navRoutes={[]}
        >
            <Container>
                <Empty />
                {/* <OperationTable navRoutes={dataItems} gotoDetailRoutePrefix="/operation/order-processing/flash-route" /> */}
            </Container>
        </Operation>
    )
}

export default ShipmentsFlash;