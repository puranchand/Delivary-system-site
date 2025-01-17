import React, { useState } from "react";
import Operation from "../Operation";
import { OperationTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationTable";
import { Container } from "@/components/container";
import { BreadcrumbTypes } from "@/components";
import { NewOrderTable } from "@/pages/network/user-table/team-crew/blocks/users/NewOrderTable";
import UsersData from '@/proway/data/UserTableData.json';
import UserSortTableData from '@/proway/data/UserSortTableData.json';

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
        path: '/operation/mapped-out/flash-route',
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

const MappedOutFlash = () => {
    const tableData = UsersData
    const [table1List, setTable1List] = useState([...UsersData]);
    const [table2List, setTable2List] = useState([...UserSortTableData]);
    
    return (
        <Operation 
            pageTitle={"Mapped Out"} 
            totalCount={25} 
            breadcrumbRoutes={routeConfig} 
            navRoutes={dataItems}
        >
            <Container>
                <OperationTable gotoDetailRoutePrefix="/operation/order-processing/flash-route" />
            </Container>
        </Operation>
    )
}

export default MappedOutFlash;