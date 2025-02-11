import { NetworkUserTableTeamCrewPage } from "@/pages/network/user-table/team-crew";
import React from "react";
import Operation from "../Operation";
import { BreadcrumbTypes, Container } from "@/components";
import { OperationTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationTable";
import { PlanFlashTable } from "@/pages/network/user-table/team-crew/blocks/users/PlanFlashTable";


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
        path: '/operation/plans/international',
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

const PlansInternational = () => {
    return (
        <Operation
            pageTitle={"Plans"} 
            totalCount={25} 
            breadcrumbRoutes={routeConfig} 
            navRoutes={[]}
        >
            <Container>
                <PlanFlashTable 
                    navRoutes={dataItems}
                    gotoDetailRoutePrefix="/operation/plans/international" 
                />
            </Container>
        </Operation>
    )
}

export default PlansInternational;