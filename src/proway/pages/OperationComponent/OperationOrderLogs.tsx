// import React from "react";
// import { Container } from "@/components/container";
import { BreadcrumbTypes, Drawer } from "@/components";
import { Textarea } from "@/components/ui/textarea";
import { About } from "@/pages/public-profile/profiles/default";
import FromToGMap from "@/proway/components/FromToGMap";
import { Grid } from "@/proway/components/Grid";
import { IAboutTable, OrderCardTypes, OrderDetailCard } from "@/proway/components/OrderDetailCard";
import OrderDetailWrapper from "@/proway/components/OrderDetailWrapper";
import SmallCard from "@/proway/components/SmallCard";
import { toAbsoluteUrl } from "@/utils";
import { useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { toast } from "sonner";


interface INavbarMenuItem {
    title: string;
    path: string;
}

interface INavbarMenuItems extends Array<INavbarMenuItem> { }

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

const OperationOrderLogs = (props: any) => {
    const { parentPath = "/flash-route" } = props;
    //   const { pathname } = useLocation();
    const { id } = useParams();
    const [open, setOpen] = useState(false);
    const [drawerTitle, setDrawerTitle] = useState("");

    const toggleDrawer = (value: boolean, title: string = "") => {
        setOpen(value)
        setDrawerTitle(title)
    }

    const routeConfig: BreadcrumbTypes = [
        {
            title: 'Operation',
            path: '/operation/order-processing/flash-route',
            active: false,

        },
        {
            title: 'Order Processing',
            path: `/operation/order-processing${parentPath}`,
            active: false
        },
        {
            title: 'Order Detail',
            path: `/operation/order-processing${parentPath}/order-details/${id}/order-summary`,
            active: true
        },
    ]

    const dataItems: INavbarMenuItems = [
        {
            title: 'Order Summary',
            path: `/operation/order-processing${parentPath}/order-details/${id}/order-summary`,
        },
        {
            title: 'Tracking Info',
            path: `/operation/order-processing${parentPath}/order-details/${id}/tracking-info`,
        },
        {
            title: 'Logs',
            path: `/operation/order-processing${parentPath}/order-details/${id}/logs`,
        },

    ];



    const itemInfo: OrderCardTypes = [
        { label: 'Order Sent at', value: '22-11-2024 14:35' },
        { label: 'Order Sent at', value: '23-11-2024 14:35' },
        { label: '', value: '' },
        { label: '', value: '' },
    ]

    const handleSubmit = (title:string) => {
        toggleDrawer(false)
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

    const renderTable = (table: IAboutTable, index: number) => {
        return (
            <tr key={index} className="border-solid border border-x-0 border-grey-500 divide-x-0 h-[37px]">
                <td className="text-sm text-gray-600 py-2 pe-1">{table.label}</td>
                <td
                    className="text-sm text-gray-900 py-2 text-right"
                    dangerouslySetInnerHTML={{ __html: table.value }}
                />
            </tr>
        );
    };

    const renderContent = () => {
        return (
            <div className={" border-0"}>
                <div className=" pt-4 pb-3 px-0">
                    <table className="table-auto w-full">
                        <tbody>
                            {itemInfo?.length ? itemInfo.map((table: IAboutTable, index: number) => {
                                return renderTable(table, index);
                            }) : []}
                        </tbody>
                    </table>
                </div>
            </div>
        )
    }

    const renderRightSideButton = () => {
        return (
            <div className="btn-right-tabs">
                <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(true, "Accept")}>Accept</button>
                <button className="btn btn-sm btn-outline btn-warning text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base whitespace-nowrap" onClick={() => toggleDrawer(true, "Put On Hold")}>Put On Hold</button>
                <button className="btn btn-sm btn-outline btn-danger text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(true, "Cancel")}>Cancel</button>
            </div>
        )
    }

    return (
        <OrderDetailWrapper
            // pageTitle={"Order Info"}
            // scoundTitle={"Customer Details​"}
            totalCount={25}
            breadcrumbRoutes={routeConfig}
            navRoutes={dataItems}
            rightSideTab={renderRightSideButton}
        >
            {renderContent()}
            <Drawer anchor={"right"} className="opration-details-drawer" open={open} onClose={() => toggleDrawer(false)}>
                <div className="">
                    <div className="flex-wrap gap-2 px-0 border-b-0">
                        <h3 className="card-title font-medium text-2xl my-2 mx-4">
                            {drawerTitle}
                        </h3>
                    </div>
                    <OrderDetailCard
                        className="border-0 mx-2 px-2 custom-b-shadow rounded-lg"
                        detailList={OrderProductType}
                    />
                    <div className="flex-wrap gap-2 px-0 border-b-0 mt-2 mx-2">
                        <div className="text-sm text-gray-600 pb-2 px-2 pe-1">
                            {"Notes"}
                        </div>
                        <div className="px-2">
                            <Textarea className="bg-neutral-100" placeholder="Type here" />
                        </div>
                    </div>
                    <div className="flex justify-between gap-2 px-0 border-b-0 mt-2 px-2 w-full bottom-5 absolute">
                        <button className="btn btn-sm btn-outline btn-secondary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(false)}>Cancel</button>
                        <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => handleSubmit(drawerTitle)}>{drawerTitle}</button>
                    </div>
                </div>
            </Drawer>
        </OrderDetailWrapper>
    )
}

export default OperationOrderLogs;



