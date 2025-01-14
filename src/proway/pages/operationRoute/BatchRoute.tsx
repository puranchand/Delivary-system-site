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
import DragDrop from "@/proway/components/DragAndDrop/DragDrop";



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

const BatchRoute = () => {
    const tableData = UsersData
    const [table1List, setTable1List] = useState([...UsersData]);
    const [table2List, setTable2List] = useState([...UserSortTableData]);

    return (
        <Operation
            pageTitle={"Order Processing"}
            totalCount={tableData?.length}
            breadcrumbRoutes={routeConfig}
            navRoutes={dataItems}
        >
              <DragDrop />

            {/* <Container>
                <Grid gap='2' lgGap='2' lgCol='2' xlCol='2'>
                    <div className="">
                        <InnerScrollDiv heigth='calc(100vh - 305px)'>
                            <OperationBatchTable dataList={table1List} btnTitle="Add" />
                        </InnerScrollDiv>

                    </div>
                    <div className="">
                        <InnerScrollDiv heigth='calc(100vh - 305px)'>
                            <OperationBatchTable dataList={table2List} btnTitle="Accept"/>
                        </InnerScrollDiv>
                    </div>
                </Grid>

            </Container> */}
        </Operation>
    )
}

export default BatchRoute;