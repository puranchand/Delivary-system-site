import React, { useState } from "react";
import { OperationTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationTable";
import { Container } from "@/components/container";
import { BreadcrumbTypes, Drawer } from "@/components";
import Operation from "./Operation";
import { Grid } from "../components/Grid";
import UsersData from '@/proway/data/UserTableData.json';
import UserSortTableData from '@/proway/data/UserSortTableData.json'
import { OperationBatchTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationBatchTable";
import { OrderCardTypes, OrderDetailCard } from "../components/OrderDetailCard";
import { Textarea } from "@/components/ui/textarea";
import PlanDetails from "../components/PlanDetails";
import { toAbsoluteUrl } from "@/utils";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import { removeLocalStorageItem } from "@/lib/utils";
import InnerScrollDiv from "../components/InnerScrollDiv";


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
        path: '/operation/plotting/flash-route',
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

interface AddressType {
    fromAddress: string;
    toAddress: string;
}

const userAddress: AddressType = {
    fromAddress: "https://www.google.com/maps/place/HC48%2B4QG,+Sulaymaniyah,+Kurdistan+Region,+Iraq/@35.5560672,45.4141989,17.31z/data=!4m5!3m4!1s0x40002c0536d143b1:0x16fc478b0991a069!8m2!3d35.5553125!4d45.4169531?entry=ttu&g_ep=EgoyMDI1MDEwNy4wIKXMDSoASAFQAw%3D%3D",
    toAddress: "https://www.google.com/maps/place/888P%2BWJM,+Baghdad,+Baghdad+Governorate,+Iraq/@33.3173375,44.3339666,17z/data=!3m1!4b1!4m5!3m4!1s0x15577f67a0a74193:0x578d37177bdf3d1e!8m2!3d33.3173375!4d44.3365469?entry=ttu&g_ep=EgoyMDI1MDEwNy4wIKXMDSoASAFQAw%3D%3D",
}

const OrderProductType: OrderCardTypes = [
    { label: 'Operation ID', value: '27-1973-05' },
    { label: 'Order ID', value: '545-866-888' },
    { label: 'Collection Required', value: 'Yes' },
    { label: 'Order Status', value: 'Placed' },
    { label: 'Courier Zone', value: 'In-City' },
    { label: 'Date', value: '24-10-2024 14:15:00' },
    { label: 'Signature Required:', value: 'Yes' },
    { label: '2FA', value: 'No' },
];

const OperationPlotting = () => {
    const navigate = useNavigate();
    const tableData = UsersData
    const [table1List, setTable1List] = useState([...UsersData]);
    const [table2List, setTable2List] = useState([...UserSortTableData]);
    const [openPlanDrawer, setOpenPlanDrawer] = useState(false)

    const handPlanData = (isOpen: boolean) => {
        setOpenPlanDrawer(isOpen)
    }

    const handleSubmit = (value: boolean, title: string) => {
        setOpenPlanDrawer(value)
        navigate("/operation/plans/flash-route")
        removeLocalStorageItem("orderUserList")
        toast(``, {
            description: "Order " + title,
            action: {
                label: 'close',
                onClick: () => console.log('close')
            },
            position: 'top-center',
            duration: 2000
        });
    }

    const searchingKeys = ["operationID", "orderId", "courierZone", "Weight"]

    return (
        <>
            <Operation
                pageTitle={"Plotting"}
                contentClass="plotting-wrapper"
                totalCount={(table1List?.length + table2List?.length) || 0}
                breadcrumbRoutes={routeConfig}
                navRoutes={dataItems}
                navRoutesRightButtons={
                    <div className="flex justify-center items-center" style={{ position: "relative", bottom: '6px' }}>
                        <button
                            className={`btn btn-sm btn-light btn-primary justify-center mr-2 min-h-[50px] inline-block opacity-50 `}
                        // onClick={() => handPlanData(true)}
                        >
                            <img src={toAbsoluteUrl("/media/colored-icon/scooter.svg")} />
                        </button>
                        <button
                            className={`btn btn-sm btn-light btn-primary justify-center min-h-[50px] inline-block	mr-2`}
                        // onClick={() => handPlanData(true)}
                        >
                            <img src={toAbsoluteUrl("/media/colored-icon/suv-car.svg")} />
                        </button>
                        <button
                            className={`btn btn-sm btn-outline btn-primary justify-center min-w-[100px] inline-block `}
                            onClick={() => handPlanData(true)}
                        >
                            {"Plan"}
                        </button>
                    </div>

                }
            >
                {/* <InnerScrollDiv heigth='calc(100vh - 235px)'> */}
                    <Container>
                        <Grid gap='2' lgGap='2' mdCol='1' lgCol='2' xlCol='2' >
                            <div className="">
                                {/* <InnerScrollDiv heigth='calc(100vh - 235px)'> */}
                                    <OperationBatchTable dataList={table1List} btnTitle="Add" searchKeys={searchingKeys} />
                                {/* </InnerScrollDiv> */}
                            </div>
                            <div className="">
                                {/* <InnerScrollDiv heigth='calc(100vh - 235px)'> */}
                                    <OperationBatchTable dataList={table2List.slice(0, 3)} searchKeys={searchingKeys} btnTitle="Remove" btnClass="btn-danger" />
                                {/* </InnerScrollDiv> */}
                            </div>
                        </Grid>
                    </Container>
                    <Drawer anchor={"right"} className="plan-details-drawer" open={openPlanDrawer} onClose={() => handPlanData(false)}>
                        <PlanDetails handleCancel={handPlanData} handleSubmit={() => handleSubmit(false, "Plan Created")} />
                    </Drawer>
                {/* </InnerScrollDiv> */}
            </Operation>
        </>
    )
}

export default OperationPlotting;
