import { BreadcrumbTypes } from "@/components";
// import { ProfileActivityContent } from "@/pages/public-profile/activity";
import { Grid } from "@/proway/components/Grid";
import OrderDetailWrapper from "@/proway/components/OrderDetailWrapper";
import SmallCard from "@/proway/components/SmallCard";
import { toAbsoluteUrl } from "@/utils";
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

    const renderBlueCart = () => {
        return (
            <div className='mt-1 w-[240px] text-center bg-indigo-100 h-fit px-2 py-1 rounded-lg'>
                <div className="flex-wrap gap-2 px-0 border-b-0">
                    <h3 className="card-title font-medium text-2xl">
                        {"Order Placed"}
                    </h3>
                </div>
                <div className="">
                    <div className="text-sm text-gray-600">
                        {"Your order has been placed successfully and is awaiting confirmation."}
                    </div>
                    <div className="text-sm text-gray-900">
                        {"22-11-2024 08:15"}
                    </div>
                </div>
            </div>
        )
    }

    const renderContent = () => {
        return (
            <Grid mdCol='2' lgCol='2' xlCol='2' className="px-2">
                <div>
                    {renderBlueCart()}
                    {renderBlueCart()}
                </div>


                <div className='mt-1 mb-2'>
                    <div className="mt-0 mb-4">
                        <img src={toAbsoluteUrl('/media/app/map-img.png')} alt="map" className="w-full" />
                        {/* <FromToGMap /> */}
                    </div>
                    <SmallCard
                        className="custom-b-shadow mb-4 h-20"
                        title="From"
                        content={<span className="font-medium text-gray-700 text-2xs w-[250px]">
                            {"HC48+4QG, Sulaymaniyah, Sulaymaniyah Governorate, Iraq"}
                        </span>}
                        iconSrc={toAbsoluteUrl('/media/app/opration-icon/geo-alt-fill.svg')}
                    />
                    <SmallCard
                        className="custom-b-shadow mb-4 h-20"
                        title="To"
                        content={<span className="font-medium text-gray-700 text-2xs">
                            {"888P+WJM, Baghdad, Baghdad Governorate, Iraq"}
                        </span>}
                        iconSrc={toAbsoluteUrl('/media/app/opration-icon/geo-alt-fill.svg')}
                    />
                </div>
            </Grid>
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



