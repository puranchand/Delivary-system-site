import React from "react";
import Operation from "../Operation";
import { OperationTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationTable";
import { Container } from "@/components/container";
import { BreadcrumbTypes } from "@/components";
import ReactHelmet from "@/proway/components/ReactHelmet";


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
        title: 'Order Processing',
        path: '/operation/order-processing/flash-route',
        active: true
    },
]

const dataItems: INavbarMenuItems = [
    {
        title: 'Flash Route',
        path: '/operation/order-processing/flash-route',
    },
    {
        title: 'Batch Route',
        path: '/operation/order-processing/batch-route',
    },
    {
        title: 'Domestic',
        path: '/operation/order-processing/domestic',
    },
    {
        title: 'International',
        path: '/operation/order-processing/international',
    },
];

const FlashRoute = () => {
    
    return (
        <>
        {/* <ReactHelmet title={"flash-route"} /> */}
        <Operation 
            pageTitle={"Order Processing"} 
            totalCount={25} 
            breadcrumbRoutes={routeConfig} 
            navRoutes={dataItems}
        >
            <Container>
                <OperationTable gotoDetailRoutePrefix="/operation/order-processing/flash-route" />
            </Container>
        </Operation>
        </>
        
    )
}

export default FlashRoute;