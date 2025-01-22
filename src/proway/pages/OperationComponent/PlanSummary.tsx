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
import { useParams } from "react-router-dom";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";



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

const PlanSummary = (props: any) => {
    const { parentPath = "/flash-route" } = props;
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
                title: 'Plans',
                path: `/operation/plans${parentPath}`,
                active: false
            },
            {
                title: 'Info',
                path: `/operation/plans${parentPath}/order-details/${id}/mapped-out-summary`,
                active: true
            },
        ]
    
        const dataItems: INavbarMenuItems = [
            {
                title: 'Plan Summary',
                path: `/operation/plans${parentPath}/order-details/${id}/plans-summary`,
            },
            {
                title: 'Plan Map',
                path: `/operation/plans${parentPath}/order-details/${id}/plans-map`,
            },
            {
                title: 'Logs',
                path: `/operation/plans${parentPath}/order-details/${id}/logs`,
            },
        ];

    const trackingInfo: any = [
        {
            title: 'Plan Ready',
            desc: 'Lorem Ipsum is simply dummy text of the printing',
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


    const orderInfo: OrderCardTypes = [
        { label: 'Plan ID', value: '01-256-88' },
        { label: 'Operation ID', value: '27-1973-05' },
        { label: 'No. of Stops', value: '5' },
        { label: 'Estimated Distance', value: '8km' },
        { label: 'ETA(HH:MM)', value: '00:30' },
        { label: 'Total Weight', value: '14kg' },
        { label: 'Courier Zone', value: 'In-City' },
        { label: 'Start Point', value: 'Courier Zone' },
        { label: 'End Point', value: 'Unnamed Road, Turaq, Iraq' },
        { label: 'Earnings', value: '15$' },
        { label: 'Plan Status', value: 'Planned' },
    ];

    const senderInfo: OrderCardTypes = [
        { label: 'Name', value: 'Karwan Khalid' },
        { label: 'Type Of Vehicle', value: ' Car' },
        { label: 'Vehicle Number', value: '14 G 34567' },
        { label: 'Phone Number​', value: '+964770 8887585' },
        // { label: 'City', value: 'Baghdad' },
    ];

    const itemInfo: OrderCardTypes = [
        { label: 'Title', value: 'Large letter' },
        { label: 'Dimensions', value: '10 x 13 x 12' },
        { label: 'Weight', value: '750g' },
        { label: 'Price​', value: '1.55$' },
    ]

    const renderBlueCart = (product: any, index: number) => {
        const indexNum: number = index + 1
        return (
            <div className={`${isEven(indexNum) ? 'right' : ''} w-full bg-white relative`}>
                <div className="w-100-0 start-0 top-9 absolute bottom-0 rtl:-translate-x-1/2 translate-x-1/2 border-s-4 border-dashed border-s-gray-300">
                    <div className="relative top-[-36px] left-[-20px] flex items-center justify-center shrink-0 bg-grey-300 rounded-full size-9 text-gray-600">
                        {product.taskCompleted ?
                            <img className="text-base w-[20px]" src={toAbsoluteUrl('/media/app/green-tick.svg')} /> :
                            <span className="h-[20px] w-[20px] inline-block rounded-full bg-slate-300"></span>}
                    </div>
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
            <Grid mdCol='2' lgCol='2' xlCol='2' gap='2' lgGap="2" className="px-0 overflow-x-hidden">
                <div className='mt-1 mb-2 mx-2'>
                    <div className="flex-wrap gap-2 px-0 border-b-0">
                        <h3 className="card-title font-medium text-2xl">
                            {"Mapped Out Info"}
                        </h3>
                    </div>
                    <OrderDetailCard
                        className="border-0"
                        detailList={orderInfo}
                    />
                    {/* <div className="flex-wrap gap-2 px-2 rounded-md border-b-0 custom-b-shadow">
                        <h3 className="card-title font-medium text-2xl">
                            {"Driver Details​​"}
                        </h3>
                        <OrderDetailCard
                            className="border-0"
                            detailList={senderInfo}
                        />
                    </div> */}
                    
                    {/* <div className="flex-wrap gap-2 px-0 border-b-0">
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
                    </div> */}
                </div>
                <div className="tracking-info-chip ">
                    {trackingInfo.map((product: any, index: number) => {
                        return renderBlueCart(product, index)
                    })}
                </div>
            </Grid>
        )
    }

    const renderRightSideButton = () => {
        return (
            <div className="btn-right-tabs">
                <button className="btn btn-sm btn-outline btn-success text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(true, "Assign Driver")}>Assign Driver</button>
                <button className="btn btn-sm btn-outline btn-danger text-center mx-2 mt-1 min-w-[140px] items-center justify-center text-base" onClick={() => toggleDrawer(true, "Change Plan")}>Change Plan </button>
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
                            <Textarea className="bg-slate-200" />
                        </div>
                    </div>
                    <div className="flex justify-between gap-2 px-0 border-b-0 mt-2 px-2 w-full bottom-5 absolute">
                        <button className="btn btn-sm btn-outline btn-secondary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(false)}>Cancel</button>
                        <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(false)}>{drawerTitle}</button>
                    </div>
                </div>
            </Drawer>
        </OrderDetailWrapper>
    )
}

export default PlanSummary;



