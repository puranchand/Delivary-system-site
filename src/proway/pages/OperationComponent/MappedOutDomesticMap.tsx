import { BreadcrumbTypes, Drawer } from "@/components";
import { Textarea } from "@/components/ui/textarea";
import { MappedOutMapTable } from "@/pages/network/user-table/team-crew/blocks/users/MappedOutMapTable";
import FromToGMap from "@/proway/components/FromToGMap";
// import { ProfileActivityContent } from "@/pages/public-profile/activity";
import { Grid } from "@/proway/components/Grid";
import { OrderCardTypes, OrderDetailCard } from "@/proway/components/OrderDetailCard";
import OrderDetailWrapper from "@/proway/components/OrderDetailWrapper";
import SmallCard from "@/proway/components/SmallCard";
import { toAbsoluteUrl, isEven } from "@/utils";
import { useState } from "react";
import { useParams } from "react-router-dom";
import UserData from "@/proway/data/UserMappedOutMapData.json"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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

const MappedOutDomesticMap = (props: any) => {
    const { parentPath = "/domestic" } = props;
    const { id } = useParams();
    const [open, setOpen] = useState(false);
    const [drawerTitle, setDrawerTitle] = useState("");

    const toggleDrawer = (value: boolean, title: string = "") => {
        setOpen(value)
        setDrawerTitle(title)
    }

    const handleSubmit = (value: boolean, title: string = "") => {
        setOpen(value)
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

    const routeConfig: BreadcrumbTypes = [
        {
            title: 'Operation',
            path: '/operation/order-processing/flash-route',
            active: false,

        },
        {
            title: 'Mapped Out',
            path: `/operation/mapped-out${parentPath}`,
            active: false
        },
        {
            title: 'Info',
            path: `/operation/mapped-out${parentPath}/order-details/${id}/mapped-out-summary`,
            active: true
        },
    ]

    const dataItems: INavbarMenuItems = [
        {
            title: 'Mapped Out Summary',
            path: `/operation/mapped-out${parentPath}/order-details/${id}/mapped-out-summary`,
        },
        {
            title: 'Mapped Out Map',
            path: `/operation/mapped-out${parentPath}/order-details/${id}/mapped-out-map`,
        },
        {
            title: 'Logs',
            path: `/operation/mapped-out${parentPath}/order-details/${id}/logs`,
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


    const orderInfo: OrderCardTypes = [
        { label: 'Mapped Out ID', value: '545-866-888' },
        { label: 'Plan ID', value: '545-866-888' },
        { label: 'Operation ID', value: '545-866-888' },
        { label: 'Order Id:', value: '11-396-544' },
        { label: 'Distance:', value: '2km' },
        { label: 'ETA(HH:MM)', value: '00:30' },
        { label: 'No. of Stops', value: '4' },
        { label: 'Driver:', value: 'Karwan Khalid' },
        { label: 'Notify Customer :', value: '5 Stops away' },
    ];

    const renderContent = () => {
        return (
            <Grid mdCol='2' lgCol='2' xlCol='2' gap='2' lgGap="2" className="px-0">
                <div className='mt-1 mb-2 mx-2'>
                    <MappedOutMapTable dataList={UserData}  />
                </div>
                <div className="mt-1 mb-2 mx-2">
                    <FromToGMap />
                    <div className="flex-wrap gap-2 px-2 rounded-md border-b-0 custom-b-shadow mt-2">
                        <h3 className="card-title font-medium text-2xl">
                            {"Summary"}
                        </h3>
                        <OrderDetailCard
                            className="border-0"
                            detailList={orderInfo}
                        />
                    </div>
                </div>
            </Grid>
        )
    }

    const renderRightSideButton = () => {
        return (
            <div className="btn-right-tabs">
                <div className="flex flex-wrap gap-1 mt-1">
                    <Select defaultValue="">
                        <SelectTrigger className="w-40" size="sm">
                            <SelectValue placeholder="Select Action" />
                        </SelectTrigger>
                        <SelectContent className="w-40">
                            <SelectItem value="Complete Plan" className='text-left m-0'>
                                Journey Assigned
                            </SelectItem>
                            <SelectItem value="Unassign">
                                Journey Started
                            </SelectItem>
                            <SelectItem value="Change Driver">
                                Journey Ended
                            </SelectItem>
                            <SelectItem value="Cancel Mapped out">
                                Journey Canceled
                            </SelectItem>
                            <SelectItem value="Cancel Mapped out">
                                {/* <img
                                        src={"/media/app/grey-cross.svg"}
                                        className='h-[18] w-auto inline-block mr-2'
                                        alt="check-mark"
                                    /> */}
                                Journey Awaiting Resolution
                            </SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" >Submit</button>
                <button className="btn btn-sm btn-outline btn-warning text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(true, "Unassign")}>Unassign</button>
                <button className="btn btn-sm btn-outline btn-danger text-center mx-2 mt-1 min-w-[140px] items-center justify-center text-base" onClick={() => toggleDrawer(true, "Change Driver ")}>Change Driver </button>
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
                        <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => handleSubmit(false, drawerTitle)}>{drawerTitle}</button>
                    </div>
                </div>
            </Drawer>
        </OrderDetailWrapper>
    )
}

export default MappedOutDomesticMap;

