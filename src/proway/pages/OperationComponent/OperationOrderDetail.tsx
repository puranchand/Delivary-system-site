// import React from "react";
// import { Container } from "@/components/container";
import { BreadcrumbTypes } from "@/components";
import { useResponsive } from "@/hooks";
import { About } from "@/pages/public-profile/profiles/default";
import FromToGMap from "@/proway/components/FromToGMap";
import { Grid } from "@/proway/components/Grid";
import ImageSlider from "@/proway/components/ImageSlider";
import { ModalComponent } from "@/proway/components/ModalComponent";
import { OrderCardTypes, OrderDetailCard } from "@/proway/components/OrderDetailCard";
import OrderDetailWrapper from "@/proway/components/OrderDetailWrapper";
import SmallCard from "@/proway/components/SmallCard";
import { toAbsoluteUrl } from "@/utils";
import { useState } from "react";
import { useLocation, useParams } from "react-router-dom";


interface INavbarMenuItem {
    title: string;
    path: string;
}

interface INavbarMenuItems extends Array<INavbarMenuItem> { }

const OperationOrderDetail = () => {

    //   const { pathname } = useLocation();
    const [open, setOpen] = useState(false) 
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

    const orderInfo: OrderCardTypes = [
        { label: 'Order ID', value: '545-866-888' },
        { label: 'Order Status', value: 'Placed' },
        { label: 'Carrier Zone', value: 'In-City' },
        { label: 'Date', value: '24-10-2024 14:15:00' },
        { label: 'Signature Required:', value: 'Yes' },
        { label: '2FA', value: 'No' },
    ];

    const senderInfo: OrderCardTypes = [
        { label: 'Customer ID​', value: '185-556-33' },
        { label: 'Name', value: 'Jafar Mustafa' },
        { label: 'Email​', value: 'Jafarmustafa@example.com' },
        { label: 'Phone Number​', value: '+964770 8887585' },
        { label: 'City', value: 'Baghdad' },
    ];

    const itemInfo: OrderCardTypes = [
        { label: 'Title', value: 'Large letter' },
        { label: 'Dimensions', value: '10 x 13 x 12' },
        { label: 'Weight', value: '750g' },
        { label: 'Price​', value: '1.55$' },
    ]

    const renderContent = () => {
        return (
            <Grid mdCol='2' lgCol='2' xlCol='2' className="px-2">
                <div className='mt-1 mb-2'>
                    <div className="flex-wrap gap-2 px-0 border-b-0">
                        <h3 className="card-title font-medium text-2xl">
                            {"Order Info"}
                        </h3>
                    </div>
                    <OrderDetailCard
                        className="border-0"
                        detailList={orderInfo}
                    />
                    {/* <SmallCard className="custom-b-shadow" /> */}
                    <OrderDetailCard
                        className="border-0 custom-b-shadow h-32 mb-2"
                        withIcon={true}
                        iconSrc={toAbsoluteUrl('/media/app/opration-icon/delivary-Box.svg')}
                        detailList={itemInfo}
                    />
                    <div className="flex-wrap gap-2 px-0 border-b-0">
                        <h3 className="card-title font-medium text-2xl">
                            {"Sender Details​"}
                        </h3>
                    </div>
                    <OrderDetailCard
                        className="border-0"
                        detailList={senderInfo}
                    />
                    <div className="flex-wrap gap-2 px-0 border-b-0">
                        <h3 className="card-title font-medium text-2xl">
                            {"Commodities​"}
                        </h3>
                    </div>
                    <div className="mt-3">
                    <div className="text-sm text-gray-600 pb-2 pe-1">
                        {"Includes Lithium Battery"}
                    </div>
                    </div>
                    <div className="text-sm text-gray-600 pb-2 pe-1">
                        {"Lorem Ipsum is simply dummy text of the printing and typesetting industry"}
                    </div>
                    <a href="#" onClick={() => setOpen(true)} className="underline text-primary text-sm" >View Images</a>
                </div>
                <div className='mt-1 mb-2'>
                    <div className="mt-6 mb-4">
                        <img src={toAbsoluteUrl('/media/app/map-img.png')} alt="map" className="w-full" />
                        {/* <FromToGMap /> */}
                    </div>
                    <SmallCard
                        className="custom-b-shadow mb-4 h-24"
                        title="From"
                        content={<span className="font-medium text-gray-700 text-2xs w-[250px]">
                            {"HC48+4QG, Sulaymaniyah, Sulaymaniyah Governorate, Iraq"}
                        </span>}
                        iconSrc={toAbsoluteUrl('/media/app/opration-icon/geo-alt-fill.svg')}
                    />
                    <SmallCard
                        className="custom-b-shadow mb-4 h-24"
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

    const desktopMode = useResponsive('up', 'sm');
    const mobileMode = useResponsive('down', 'sm');

    return (
        <OrderDetailWrapper
            // pageTitle={"Order Info"}
            // scoundTitle={"Customer Details​"}
            totalCount={25}
            breadcrumbRoutes={routeConfig}
            navRoutes={dataItems}
        >
            {renderContent()}
            <ModalComponent 
                open={open} 
                onOpenChange={() => setOpen(!open)} 
                className={`product-slider-modal max-w-[1157px] ${mobileMode ? 'max-h-[480px]' : 'max-h-[720px]'} ${mobileMode ? 'w-[100%] px-2' : 'w-[82%]'} h-[72%]  top-[5%] lg:top-[15%] translate-y-0 [&>button]:top-8 [&>button]:end-7`}  
                content={<div className="h-full w-full">
                    <ImageSlider />
                    </div>
                }         
            />
        </OrderDetailWrapper>
    )
}

export default OperationOrderDetail;



