// import React from "react";
// import { Container } from "@/components/container";
import { BreadcrumbTypes } from "@/components";
import { About } from "@/pages/public-profile/profiles/default";
import FromToGMap from "@/proway/components/FromToGMap";
import { Grid } from "@/proway/components/Grid";
import { IAboutTable, OrderCardTypes, OrderDetailCard } from "@/proway/components/OrderDetailCard";
import OrderDetailWrapper from "@/proway/components/OrderDetailWrapper";
import SmallCard from "@/proway/components/SmallCard";
import { toAbsoluteUrl } from "@/utils";
import { useLocation, useParams } from "react-router-dom";


interface INavbarMenuItem {
    title: string;
    path: string;
}

interface INavbarMenuItems extends Array<INavbarMenuItem> { }

const OperationOrderLogs = () => {

    //   const { pathname } = useLocation();
    const { id } = useParams();

    const routeConfig: BreadcrumbTypes = [
        {
            title: 'Operation',
            path: '',
            active: false,

        },
        {
            title: 'Order Processing',
            path: '/operation/order-processing/order-details',
            active: false
        },
        {
            title: 'Order Details',
            path: `/operation/order-processing/order-details/${id}`,
            active: true
        },
    ]

    const dataItems: INavbarMenuItems = [
        {
            title: 'Order Summary',
            path: `/operation/order-processing/order-details/${id}/order-summary`,
        },
        {
            title: 'Tracking Info',
            path: `/operation/order-processing/order-details/${id}/tracking-info`,
        },
        {
            title: 'Logs',
            path: `/operation/order-processing/order-details/${id}/logs`,
        },

    ];



    const itemInfo: OrderCardTypes = [
        { label: 'Order Sent at', value: '22-11-2024 14:35' },
        { label: 'Order Sent at', value: '23-11-2024 14:35' },
        { label: '', value: '' },
        { label: '', value: '' },
    ]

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

    return (
        <OrderDetailWrapper
            // pageTitle={"Order Info"}
            // scoundTitle={"Customer Details​"}
            totalCount={25}
            breadcrumbRoutes={routeConfig}
            navRoutes={dataItems}
        >
            {renderContent()}
        </OrderDetailWrapper>
    )
}

export default OperationOrderLogs;



