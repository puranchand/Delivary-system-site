// import React from "react";
// import { Container } from "@/components/container";
import { BreadcrumbTypes, Drawer } from "@/components";
import { Textarea } from "@/components/ui/textarea";
import { useResponsive } from "@/hooks";
import { userDataByTitle } from "@/lib/utils";
import { About } from "@/pages/public-profile/profiles/default";
import FromToGMap from "@/proway/components/FromToGMap";
import { Grid } from "@/proway/components/Grid";
import ImageSlider from "@/proway/components/ImageSlider";
import { ModalComponent } from "@/proway/components/ModalComponent";
import { OrderCardTypes, OrderDetailCard } from "@/proway/components/OrderDetailCard";
import ShipmentDetailWrapper from "@/proway/components/ShipmentDetailWrapper";
import SmallCard from "@/proway/components/SmallCard";
import { toAbsoluteUrl } from "@/utils";
import { useState } from "react";
import { useParams } from "react-router-dom";
import ShipmentsUserData from "@/proway/data/ShipmentsData.json";
import { ButtonByType } from "@/proway/tables/tableBtn";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const shipmentTableData = userDataByTitle(ShipmentsUserData, "Pre Shipment")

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


interface INavbarMenuItem {
    title: string;
    path: string;
}

interface INavbarMenuItems extends Array<INavbarMenuItem> { }

const ShipmentRecordsOrderSummary = (props: any) => {
    const { parentPath = "records" } = props;
    //   const { pathname } = useLocation();

    const [isOpen, setIsOpen] = useState(false)
    const [open, setOpen] = useState(false)
    const { id } = useParams();

    const [drawerTitle, setDrawerTitle] = useState("");

    const toggleDrawer = (value: boolean, title: string = "") => {
        setOpen(value)
        setDrawerTitle(title)
    }


    const routeConfig: BreadcrumbTypes = [
        {
            title: 'Shipments',
            path: `/shipments/pre-shipment`,
            active: false,

        },
        {
            title: 'Record',
            path: `/shipments/${parentPath}/`,
            active: false
        },
        {
            title: 'Order Detail',
            path: `/shipments/${parentPath}/order-details/${id}/order-summary`,
            active: true
        },
    ]

    const dataItems: INavbarMenuItems = [
        {
            title: 'Order Summary',
            path: `/shipments/${parentPath}/order-details/${id}/order-summary`,
        },
        {
            title: 'Order History',
            path: `/shipments/${parentPath}/order-details/${id}/order-history`,
        },
        {
            title: 'Logs',
            path: `/shipments/${parentPath}/order-details/${id}/logs`,
        },
    ];

    const orderInfo: OrderCardTypes = [
        { label: 'Operation ID', value: '01-256-88' },
        { label: 'Mapped Out ID', value: '08-266-34' },
        { label: 'Plan ID', value: '02-286-83' },
        { label: 'Order ID', value: '545-866-888' },
        { label: 'Collection Required', value: 'Yes' },
        { label: 'Collection ID', value: '01-256-96' },
        { label: 'Order Status', value: ButtonByType('Out for Delivery') },
        { label: 'Courier Zone', value: 'In-City' },
        { label: 'Date', value: '24-10-2024 14:15:00' },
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
                        className="border-0 custom-b-shadow h-28 mb-2"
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
                    <div className="mt-1">
                        <div className="text-sm text-gray-600 pb-1 pe-1">
                            {"Includes Lithium Battery"}
                        </div>
                    </div>
                    <div className="text-sm text-gray-600 pb-1 pe-1">
                        {"Lorem Ipsum is simply dummy text of the printing and typesetting industry"}
                    </div>
                    <a href="#" onClick={() => setIsOpen(true)} className="underline text-primary text-sm" >View Images</a>
                </div>
                <div className='mt-1 mb-2'>
                    <div className="mt-6 mb-4">
                        {/* <img src={toAbsoluteUrl('/media/app/map-img.png')} alt="map" className="w-full" /> */}
                        <FromToGMap />
                    </div>
                    <SmallCard
                        className="custom-b-shadow mb-4 h-24"
                        title="From"
                        content={<span className="font-medium text-gray-700 text-2xs w-[250px]">
                            {"HC48+4QG, Sulaymaniyah, Sulaymaniyah Governorate, Iraq"}
                        </span>}
                        iconSrc={toAbsoluteUrl('/media/app/opration-icon/geo-alt-fill.svg')}
                        primaryBtn={<a className="btn btn-icon btn-xs btn-clear btn-light" href={userAddress.fromAddress} target="_blank" >
                            <img src={toAbsoluteUrl('/media/app/opration-icon/link-icon.svg')} className="h-[17px]" alt="" />
                        </a>}
                    />
                    <SmallCard
                        className="custom-b-shadow mb-4 h-24"
                        title="To"
                        content={<span className="font-medium text-gray-700 text-2xs">
                            {"888P+WJM, Baghdad, Baghdad Governorate, Iraq"}
                        </span>}
                        iconSrc={toAbsoluteUrl('/media/app/opration-icon/geo-alt-fill.svg')}
                        primaryBtn={<a className="btn btn-icon btn-xs btn-clear btn-light" href={userAddress.toAddress} target="_blank" >
                            <img src={toAbsoluteUrl('/media/app/opration-icon/link-icon.svg')} className="h-[17px]" alt="" />
                        </a>}
                    />
                </div>
            </Grid>
        )
    }

    const renderRightSideButton = () => {
        return (
            <div className="btn-right-tabs">
                <div className="flex flex-wrap gap-1 mt-1">
                    <Select defaultValue="">
                        <SelectTrigger className="w-44" size="sm">
                            <SelectValue placeholder="Select Action" />
                        </SelectTrigger>
                        <SelectContent className="w-44">
                            <SelectItem value="Out for Delivery">
                                <img
                                    src={"/media/app/opration-icon/check-mark-action.svg"}
                                    className='h-[18px] w-auto inline-block mr-2'
                                    alt="recept-icon"
                                />
                                Out for Delivery
                            </SelectItem>
                            <SelectItem value="Deliver">
                                <img
                                    src={"/media/app/opration-icon/pause-action.svg"}
                                    className='h-[16px] w-auto inline-block mr-2'
                                    alt="check-mark"
                                />
                                Deliver
                            </SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" >Submit</button>
                {/* <button className="btn btn-sm btn-outline btn-warning text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(true, "Put On Hold")}>Put On Hold</button>
                <button className="btn btn-sm btn-outline btn-danger text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(true, "Cancel")}>Cancel</button> */}
            </div>
        )
    }

    // const desktopMode = useResponsive('up', 'sm');
    // const mobileMode = useResponsive('down', 'sm');

    return (
        <ShipmentDetailWrapper
            // pageTitle={"Order Info"}
            // scoundTitle={"Customer Details​"}
            totalCount={shipmentTableData.length}
            breadcrumbRoutes={routeConfig}
            navRoutes={dataItems}
            rightSideTab={renderRightSideButton}
        >
            {renderContent()}
            <ModalComponent
                open={isOpen}
                onOpenChange={() => setIsOpen(!isOpen)}
                className={`product-image-slider-modal rounded-2xl`}
                content={<div className="h-full w-full">
                    <ImageSlider />
                </div>
                }
            />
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
                        <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(false)}>{drawerTitle}</button>
                    </div>
                </div>
            </Drawer>
        </ShipmentDetailWrapper>
    )
}

export default ShipmentRecordsOrderSummary;
