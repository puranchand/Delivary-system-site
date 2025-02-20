import React, { useState } from "react";
import { OperationTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationTable";
import { Container } from "@/components/container";
import { BreadcrumbTypes, Drawer } from "@/components";
import UsersData from '@/proway/data/UserTableData.json';
import UserSortTableData from '@/proway/data/UserSortTableData.json'
import { OperationBatchTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationBatchTable";
import { Textarea } from "@/components/ui/textarea";
import Operation from "../Operation";
import { Grid } from "@/proway/components/Grid";
import PlanDetails from "@/proway/components/PlanDetails";
import { toAbsoluteUrl } from "@/utils";


interface INavbarMenuItem {
    title: string;
    path: string;
}

interface INavbarMenuItems extends Array<INavbarMenuItem> { }

const routeConfig: BreadcrumbTypes = [
    {
        title: 'Operation',
        path: '/operation/order-processing/flash-route',
        active: true,

    },
    {
        title: 'Plotting',
        path: '/operation/plotting/international',
        active: true
    },
]

const dataItems: INavbarMenuItems = [
    {
        title: 'Flash Route',
        path: '/operation/plotting/flash-route',
    },
    {
        title: 'Batch Route',
        path: '/operation/plotting/batch-route',
    },
    {
        title: 'Domestic',
        path: '/operation/plotting/domestic',
    },
    {
        title: 'International',
        path: '/operation/plotting/international',
    },
];

const PlottingInternational = () => {

    const tableData = UsersData
    const [table1List, setTable1List] = useState([...UsersData]);
    const [table2List, setTable2List] = useState([...UserSortTableData]);
    const [openPlanDrawer, setOpenPlanDrawer] = useState(false)

    const handPlanData = (isOpen: boolean) => {
        setOpenPlanDrawer(isOpen)
    }

    return (
        <Operation
            pageTitle={"Plotting"}
            contentClass="plotting-wrapper"
            totalCount={tableData.length}
            breadcrumbRoutes={routeConfig}
            navRoutes={dataItems}
            navRoutesRightButtons={
                <div className="flex justify-center items-center" style={{position: "relative", bottom: '6px'}}>
                    <button
                        className={`btn btn-sm btn-light btn-primary justify-center mr-2 min-h-[50px] inline-block bottom-4px relative `}
                        // onClick={() => handPlanData(true)}
                    >
                        <img src={toAbsoluteUrl("/media/colored-icon/delivery-mini-truck.svg")} />
                    </button>
                    <button
                        className={`btn btn-sm btn-light btn-primary justify-center min-h-[50px] inline-block relative bottom-4px	mr-2`}
                        // onClick={() => handPlanData(true)}
                    >
                        <img src={toAbsoluteUrl("/media/colored-icon/delivery-truck.svg")} />
                    </button>
                    {/* <button
                        className={`btn btn-sm btn-light btn-primary justify-center min-h-[50px] inline-block opacity-50 mr-2`}
                        onClick={() => handPlanData(true)}
                    >
                        <img src={toAbsoluteUrl("/media/colored-icon/mini-truck.svg")} />
                    </button> */}
                    <button
                        className={`btn btn-sm btn-outline btn-primary justify-center min-w-[100px] inline-block`}
                        onClick={() => handPlanData(true)}
                    >
                        {"Plan"}
                    </button>
                </div>

            }
        >
            <>
            <Container>
                <Grid gap='2' lgGap='2' mdCol='1' lgCol='2' xlCol='2'>
                    <div className="">
                        <OperationBatchTable dataList={table1List} btnTitle="Add" />
                    </div>
                    <div className="">
                        {/* <InnerScrollDiv heigth='calc(100vh - 305px)'> */}
                        <OperationBatchTable dataList={table2List} btnTitle="Remove" btnClass="btn-danger" />
                        {/* </InnerScrollDiv> */}
                    </div>
                </Grid>
            </Container>
            <Drawer anchor={"right"} className="plan-details-drawer" open={openPlanDrawer} onClose={() => handPlanData(false)}>
                <PlanDetails handleCancel={handPlanData}/>
            </Drawer>
            </>
        </Operation>
    )
}

export default PlottingInternational;
