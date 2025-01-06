import { BreadcrumbTypes } from "@/components";
import { ProfileActivityContent } from "@/pages/public-profile/activity";
import OrderDetailWrapper from "@/proway/components/OrderDetailWrapper";
import { useParams } from "react-router-dom";


interface INavbarMenuItem {
    title: string;
    path: string;
}

interface INavbarMenuItems extends Array<INavbarMenuItem> { }

const OperationTrackingInfo = () => {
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

    const renderContent = () => {
        return (
            <ProfileActivityContent />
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

export default OperationTrackingInfo;



