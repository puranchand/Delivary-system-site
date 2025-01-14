import { NetworkUserTableTeamCrewPage } from "@/pages/network/user-table/team-crew";
import React, { useState } from "react";
import Operation from "../Operation";
import { NetworkSaasUsersPage } from "@/pages/network";
import { BreadcrumbTypes } from "@/components";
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
const MappedOutDomestic = () => {
    const tableData = UsersData
    const [table1List, setTable1List] = useState([...UsersData]);
    const [table2List, setTable2List] = useState([...UserSortTableData]);

    return (
        <Operation
            pageTitle={"Mapped Out"}
            totalCount={tableData?.length}
            breadcrumbRoutes={routeConfig}
            navRoutes={dataItems}
        >
            <NetworkSaasUsersPage />
        </Operation>
    )
}

export default MappedOutDomestic;