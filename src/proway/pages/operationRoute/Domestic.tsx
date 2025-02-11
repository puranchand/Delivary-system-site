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
import MultiDragDrop from "@/proway/components/MultiLevelDnd/MultiDragDrop";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";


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

const Domestic = () => {
    const { isInBound } = useSelector((state: RootState) => state.operation)

    const tableData = UsersData
    const [table1List, setTable1List] = useState([...UsersData]);
    const [table2List, setTable2List] = useState([...UserSortTableData]);


    return (
        <Operation
            pageTitle={"Order Processing"}
            totalCount={tableData?.length}
            breadcrumbRoutes={routeConfig}
            navRoutes={isInBound ? dataItems : []}
        >

            {isInBound ?
                <MultiDragDrop />
                :
                <Container>
                    <OperationTable 
                        navRoutes={!isInBound ? dataItems: []}
                        navClass="left-align-nav"
                        gotoDetailRoutePrefix="/operation/order-processing/domestic" />
                </Container>
            }

        </Operation>
    )
}

export default Domestic;