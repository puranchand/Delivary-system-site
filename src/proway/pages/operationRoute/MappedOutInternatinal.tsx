// import React, { useState } from "react";
import Operation from "../Operation";
import { Container } from "@/components/container";
import { BreadcrumbTypes } from "@/components";
import UserTableData from '@/proway/data/UserMappedOutFlashData.json';
import { MappedOutFlashTable } from "@/pages/network/user-table/team-crew/blocks/users/MappedOutFlashTable";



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
        title: 'Mapped Out',
        path: '/operation/mapped-out/international',
        active: true
    },
]

const dataItems: INavbarMenuItems = [
    {
        title: 'Flash Route',
        path: '/operation/mapped-out/flash-route',
    },
    {
        title: 'Batch Route',
        path: '/operation/mapped-out/batch-route',
    },
    {
        title: 'Domestic',
        path: '/operation/mapped-out/domestic',
    },
    {
        title: 'International',
        path: '/operation/mapped-out/international',
    },
];

const MappedOutDomestic = () => {
    const tableData = UserTableData

    return (
        <Operation
            pageTitle={"Mapped Out"}
            totalCount={tableData?.length}
            breadcrumbRoutes={routeConfig}
            navRoutes={[]}
        >
            <Container>
                <MappedOutFlashTable
                    navRoutes={dataItems}
                    UsersData={tableData}
                    gotoDetailRoutePrefix="/operation/mapped-out/international"
                />
            </Container>
        </Operation>
    )
}

export default MappedOutDomestic;