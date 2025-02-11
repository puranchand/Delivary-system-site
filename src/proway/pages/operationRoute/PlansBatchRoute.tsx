import React, { useState } from "react";
import Operation from "../Operation";
import { OperationTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationTable";
import { Container } from "@/components/container";
import { BreadcrumbTypes } from "@/components";
import UsersData from '@/proway/data/UserTableData.json';
import UserSortTableData from '@/proway/data/UserSortTableData.json';
import { Grid } from "@/proway/components/Grid";
import InnerScrollDiv from "@/proway/components/InnerScrollDiv";
import { OperationBatchTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationBatchTable";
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
        path: '/operation/plans/batch-route',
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

const PlansBatchRoute = () => {
    const tableData = UsersData
    const [table1List, setTable1List] = useState([...UsersData]);
    const [table2List, setTable2List] = useState([...UserSortTableData]);

    return (
        <Operation
            pageTitle={"Plans"}
            totalCount={tableData?.length}
            breadcrumbRoutes={routeConfig}
            navRoutes={[]}
        >
            <Container>
                <PlanFlashTable 
                    navRoutes={dataItems}
                    gotoDetailRoutePrefix="/operation/plans/batch-route" 
                />
                {/* <Grid gap='2' lgGap='2' lgCol='2' xlCol='2'>
                    <div className="">
                            <OperationBatchTable dataList={table1List} btnTitle="Add" />

                    </div>
                    <div className="">
                            <OperationBatchTable dataList={table2List} btnTitle="Accept"/>
                    </div>
                </Grid> */}

            </Container>
        </Operation>
    )
}

export default PlansBatchRoute;