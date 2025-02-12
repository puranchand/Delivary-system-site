import { BreadcrumbTypes, Drawer } from "@/components";
import { Textarea } from "@/components/ui/textarea";
import FromToGMap from "@/proway/components/FromToGMap";
// import { ProfileActivityContent } from "@/pages/public-profile/activity";
import { Grid } from "@/proway/components/Grid";
import { OrderCardTypes, OrderDetailCard } from "@/proway/components/OrderDetailCard";
import OrderDetailWrapper from "@/proway/components/OrderDetailWrapper";
import SmallCard from "@/proway/components/SmallCard";
import { toAbsoluteUrl, isEven } from "@/utils";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getLocalStorage } from "@/lib/utils";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { handleOrderUserList } from "@/redux/usersSlice";
import { ButtonByType } from "@/proway/tables/tableBtn";
import { ButtonVarient } from "@/components/ui/theme-button";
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

const MappedoutSummary = (props: any) => {
    const { parentPath = "/flash-route" } = props;
    const [open, setOpen] = useState(false);
    const [drawerTitle, setDrawerTitle] = useState("");

    const [userDetails, setUserDetails] = useState({});
    const { id } = useParams();

    const UserdataList:any = getLocalStorage("orderUserList");
    const dispatch = useDispatch();
    const { orderUserList } = useSelector((state: RootState) => state.users)
    const userData = orderUserList.length ? orderUserList : UserdataList;
   

    const getUserData = () => {
        if (!orderUserList?.length) {
            dispatch(handleOrderUserList(UserdataList))
        }
    }

    const getUserDetails = () => {
        if(userData?.length && id){
            const details:any = userData.find((item:any) => item.id === id)
            setUserDetails(details)
        }
    }

    useEffect(() => {
        getUserData();
        getUserDetails();
    }, [])

    const toggleDrawer = (value: boolean, title: string = "") => {
        setOpen(value)
        setDrawerTitle(title)
    }

    const handleSumit = (value: boolean, title: string = "") => {
        setOpen(value)
        toast(``, {
            description: "Order " + title,
            action: {
                label: 'close',
                onClick: () => console.log('close')
            },
            position: 'top-center',
            duration: 1000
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
            title: 'Journey Ready',
            desc: 'Lorem Ipsum is simply dummy text of the printing',
            dateTime: '22-11-2024 08:15',
            status: 'placed',
            taskCompleted: true,
        },
        {
            title: 'Mapped Out',
            desc: 'Lorem Ipsum is simply dummy text of the printing',
            dateTime: '23-11-2024 08:30',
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
        }
    ]

    const {
        mappedOutId = '545-866-888',
        planId = '545-866-888',
        orderId = '545-866-888',
        collectionRequired = 'Yes',
        operationID = "27-1973-05",
        collectionID = '01-256-96',
        noOfItems = "5",
        EstimatedDistance = "8km",
        ETA = "00:30",
        orderDate = '24-10-2024 14:15:00',
        courierZone = "In-City",
        startPoint = "Kurdistan Region, Iraq",
        endPoint = "Unnamed Road, Turaq, Iraq",
        weight = '750g',
        dimensions = '10 x 13 x 12',
        driver = 'Karwan Khalid',
        typeOfVehicle = 'Car',
        status = "Mapped Out",
    }:any = userDetails;

    const orderInfo: OrderCardTypes = [
        { label: 'Mapped Out ID', value: mappedOutId },
        { label: 'Plan ID', value: planId },
        { label: 'Operation ID', value: operationID },
        { label: 'No. of Stops', value: noOfItems},
        { label: 'Total Distance', value: EstimatedDistance },
        { label: 'ETA(HH:MM)', value: ETA },
        { label: 'Total Weight', value: weight },
        { label: 'Start Point', value: startPoint },
        { label: 'End Point', value: endPoint },
        { label: 'Earnings', value: '15$' },
        { label: 'Plan Status', value: <span>{ButtonByType(status, "", ButtonVarient.success)}</span> },
    ];

    const senderInfo: OrderCardTypes = [
        { label: 'Name', value: driver },
        { label: 'Type Of Vehicle', value: typeOfVehicle },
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
            <Grid mdCol='1' lgCol='2' xlCol='2' gap='2' lgGap="2" className="px-0 overflow-x-hidden">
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
                    <div className="flex-wrap gap-2 px-2 rounded-md border-b-0 custom-b-shadow">
                        <h3 className="card-title font-medium text-2xl">
                            {"Driver Details​​"}
                        </h3>
                        <OrderDetailCard
                            className="border-0"
                            detailList={senderInfo}
                        />
                    </div>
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
            <div className="btn-right-tabs long-div">
                <div className="inline-block gap-1 mt-1 mr-2">
                    <Select defaultValue="">
                        <SelectTrigger className="w-44" size="sm">
                            <SelectValue placeholder="Select Action" />
                        </SelectTrigger>
                        <SelectContent className="w-44">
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
            navXlCol={1}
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
                        <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => handleSumit(false, drawerTitle)}>{drawerTitle}</button>
                    </div>
                </div>
            </Drawer>
        </OrderDetailWrapper>
    )
}

export default MappedoutSummary;



