// import React from "react";
// import { Container } from "@/components/container";
import { BreadcrumbTypes } from "@/components";
import { About } from "@/pages/public-profile/profiles/default";
import { OrderDetailCard } from "@/proway/components/OrderDetailCard";
import OrderDetailWrapper from "@/proway/components/OrderDetailWrapper";
import { useLocation, useParams } from "react-router-dom";


interface INavbarMenuItem {
    title: string;
    path: string;
}

interface INavbarMenuItems extends Array<INavbarMenuItem> { }

const OperationOrderDetail = (props: any) => {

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
            title: 'Order History',
            path: `/operation/order-processing/order-details/${id}/order-history`,
        },
        {
            title: 'Logs',
            path: `/operation/order-processing/order-details/${id}/logs`,
        },

    ];

    const renderContent = () => {
        return (
            <div>
                <div className='mt-1 mb-2'>
                    <div className="card-header flex-wrap gap-2 px-0 border-b-0">
                        <h3 className="card-title font-medium text-2xl">
                            {"Order Info"}
                        </h3>
                    </div>
                    <OrderDetailCard className="border-0" />
                    <div className="card-header flex-wrap gap-2 px-0 border-b-0">
                        <h3 className="card-title font-medium text-2xl">
                            {"Customer Details​"}
                        </h3>
                    </div>
                    <OrderDetailCard className="border-0"/>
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

export default OperationOrderDetail;



