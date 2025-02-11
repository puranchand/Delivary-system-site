import React from "react";
import Operation from "../Operation";
import { OperationTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationTable";
import { Container } from "@/components/container";
import { BreadcrumbTypes } from "@/components";
import { PlanFlashTable } from "@/pages/network/user-table/team-crew/blocks/users/PlanFlashTable";
import UsersData from '@/proway/data/UserPlanFlashData.json';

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
        title: 'Plans',
        path: '/operation/plans/flash-route',
        active: true
    },
]

const dataItems: INavbarMenuItems = [
    {
        title: 'Flash Route',
        path: '/operation/plans/flash-route',
    },
    {
        title: 'Batch Route',
        path: '/operation/plans/batch-route',
    },
    {
        title: 'Domestic',
        path: '/operation/plans/domestic',
    },
    {
        title: 'International',
        path: '/operation/plans/international',
    },
];

const PlansFlashRoute = () => {

    return (
        <Operation
            pageTitle={"Plans"}
            totalCount={UsersData?.length}
            breadcrumbRoutes={routeConfig}
            navRoutes={[]}
        >
            <Container>
                <PlanFlashTable
                    navRoutes={dataItems}
                    gotoDetailRoutePrefix="/operation/plans/flash-route" 
                />
            </Container>
        </Operation>
    )
}

export default PlansFlashRoute;