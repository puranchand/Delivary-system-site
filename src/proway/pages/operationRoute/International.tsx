import { Grid } from "@/proway/components/Grid";
import Operation from "../Operation";
import { NetworkUserTableTeamCrewPage } from "@/pages/network";
import { OperationBatchTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationBatchTable";
import UsersData from '@/proway/data/UserTableData.json';
import UserSortTableData from '@/proway/data/UserSortTableData.json'
import { BreadcrumbTypes, Container } from "@/components";
import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { OperationTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationTable";



interface INavbarMenuItem {
    title: string;
    path: string;
}

interface INavbarMenuItems extends Array<INavbarMenuItem> { }

const routeConfig: BreadcrumbTypes = [
    {
        title: 'Operation',
        path: 'operation/order-processing/flash-route',
        active: true,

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

const International = () => {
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
            <Container>
                {isInBound ?
                    <Grid gap='2' lgGap='2' mdCol='1' lgCol='2' xlCol='2'>
                        <div className="">
                            <OperationBatchTable dataList={table1List} btnTitle="Add" />
                        </div>
                        <div className="">
                            <OperationBatchTable dataList={table2List} btnTitle="Accept" />
                        </div>
                    </Grid>
                    :
                        <OperationTable 
                            navRoutes={!isInBound ? dataItems : []}
                            navClass="left-align-nav"
                            gotoDetailRoutePrefix="/operation/order-processing/international" 
                        />
                    }
            </Container>
        </Operation>
    )
}

export default International;