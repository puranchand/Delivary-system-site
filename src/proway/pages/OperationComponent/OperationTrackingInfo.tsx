import { BreadcrumbTypes, Drawer } from "@/components";
import { Textarea } from "@/components/ui/textarea";
// import { ProfileActivityContent } from "@/pages/public-profile/activity";
import { Grid } from "@/proway/components/Grid";
import { OrderCardTypes, OrderDetailCard } from "@/proway/components/OrderDetailCard";
import OrderDetailWrapper from "@/proway/components/OrderDetailWrapper";
import SmallCard from "@/proway/components/SmallCard";
import { toAbsoluteUrl } from "@/utils";
import { useState } from "react";
import { useParams } from "react-router-dom";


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
    { label: 'Carrier Zone', value: 'In-City' },
    { label: 'Date', value: '24-10-2024 14:15:00' },
    { label: 'Signature Required:', value: 'Yes' },
    { label: '2FA', value: 'No' },
];

const OperationTrackingInfo = () => {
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

    const renderBlueCart = (classes: string) => {
        return (
            <div className={`${classes} w-full bg-white`}>
                <div className={` mt-1 w-[210px] text-center bg-indigo-100 px-2 py-1 rounded-lg`}>
                    <div className="flex-wrap gap-2 px-0 border-b-0">
                        <h3 className="card-title font-medium text-xl">
                            {"Order Placed"}
                        </h3>
                    </div>
                    <div className="">
                        <div className="text-sm text-gray-600 leading-4">
                            {"Your order has been placed successfully and is awaiting confirmation."}
                        </div>
                        <div className="text-sm text-gray-900">
                            {"22-11-2024 08:15"}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    const renderContent = () => {
        return (
            <Grid mdCol='2' lgCol='2' xlCol='2' className="px-2">
                <div className="tracking-info-chip w-full">
                    {renderBlueCart("left")}
                    {renderBlueCart("right")}
                    {renderBlueCart("left")}
                    {renderBlueCart("right")}
                    {renderBlueCart("left")}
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

    const renderRightSideButton = () => {
        return (
            <div className="btn-right-tabs">
                <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(true, "Accept")}>Accept</button>
                <button className="btn btn-sm btn-outline btn-warning text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(true, "Put On Hold")}>Put On Hold</button>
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
            <Drawer anchor={"right"} open={open} onClose={() => toggleDrawer(false)}>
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
                            <Textarea className="bg-slate-200" />
                        </div>
                    </div>
                    <div className="flex justify-between gap-2 px-0 border-b-0 mt-2 mx-2 bottom-5 absolute">
                        <button className="btn btn-sm btn-outline btn-secondary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(false)}>Cancel</button>
                        <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(false)}>{drawerTitle}</button>
                    </div>
                </div>
            </Drawer>
        </OrderDetailWrapper>
    )
}

export default OperationTrackingInfo;



