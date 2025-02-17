import { BreadcrumbTypes, Drawer } from "@/components";
import { Textarea } from "@/components/ui/textarea";
import FromToGMap from "@/proway/components/FromToGMap";
// import { ProfileActivityContent } from "@/pages/public-profile/activity";
import { Grid } from "@/proway/components/Grid";
import { OrderCardTypes, OrderDetailCard } from "@/proway/components/OrderDetailCard";
import OrderDetailWrapper from "@/proway/components/OrderDetailWrapper";
import SmallCard from "@/proway/components/SmallCard";
import { toAbsoluteUrl, isEven } from "@/utils";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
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

const OperationTrackingInfo = (props: any) => {
    const { parentPath = "/flash-route" } = props;
    const { id } = useParams();
    const [open, setOpen] = useState(false);
    const [drawerTitle, setDrawerTitle] = useState("");
    const navigate = useNavigate()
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

    const trackingInfo: any = [
        {
            title: 'Order Placed',
            desc: 'Your order has been placed successfully and is awaiting confirmation.',
            dateTime: '22-11-2024 08:15',
            status: 'placed',
            taskCompleted: true,
        },
        {
            taskCompleted: false,
        },
        {
            taskCompleted: false,
        },
        {
            taskCompleted: false,
        },
        {
            taskCompleted: false,
        }
    ]

    const handleSubmit = (title:string) => {
        toggleDrawer(false)
        if(title === "Accept") {
            navigate("/operation/plotting/flash-route")
        }else {
            navigate("/operation/order-processing/flash-route")
        }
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

    const renderBlueCart = (product: any, index: number, length?: any) => {
        const indexNum: number = index + 1
        return (
            <div className={`${isEven(indexNum) ? 'right' : ''} w-full bg-white relative`}>
                {index === 0 ? "" : <div className="w-100-0 start-0 top-0 absolute bottom-0 rtl:-translate-x-1/2 translate-x-1/2 border-s-4 border-dashed border-s-gray-300"></div>}
                <div className={`w-100-0 start-0 top-12 absolute bottom-0 rtl:-translate-x-1/2 translate-x-1/2 border-s-4 border-dashed ${length === indexNum ? "border-white" : "border-s-gray-300"}`}>
                    {length > index ? <div className={`relative top-[-16px] left-[-20px] flex items-center justify-center shrink-0 ${length === indexNum ? "border-white" : "bg-grey-300"}   rounded-full size-9 text-gray-60`}>
                        {product.taskCompleted ?
                            <img className="text-base w-[20px]" src={toAbsoluteUrl('/media/app/green-tick.svg')} /> :
                            <span className="h-[20px] w-[20px] inline-block rounded-full bg-slate-300"></span>}
                    </div> : ""}
                </div>
                <div className={` mt-1 w-[180px] h-[100px] text-center bg-indigo-100 px-1 py-1 rounded-lg`}>
                    <div className="flex-wrap gap-2 px-0 border-b-0">
                        <h3 className="card-title font-medium text-l">
                            {product.title}
                        </h3>
                    </div>
                    <div className="p-0">
                        <div className="text-xs text-gray-600 leading-4">
                            {product.desc}
                        </div>
                        <div className="text-sm text-gray-900">
                            {product.dateTime}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    const renderContent = () => {
        return (
            <Grid mdCol='1' lgCol='2' xlCol='2' gap='2' lgGap="2" className="px-0">
                <div className="tracking-info-chip w-full">
                    {trackingInfo.map((product: any, index: number) => {
                        console.log(index, "index")
                        return renderBlueCart(product, index, trackingInfo.length)
                    })}
                </div>


                <div className='mt-1 mb-2'>
                    <div className="mt-0 mb-4">
                        {/* <img src={toAbsoluteUrl('/media/app/map-img.png')} alt="map" className="w-full" /> */}
                        <FromToGMap />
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

export default OperationTrackingInfo;



