import { BreadcrumbTypes, Drawer } from "@/components";
import { Textarea } from "@/components/ui/textarea";
import { MappedOutMapTable } from "@/pages/network/user-table/team-crew/blocks/users/MappedOutMapTable";
import FromToGMap, { MapCenterLocationType, MapLocationType } from "@/proway/components/FromToGMap";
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

const PlanMap = (props: any) => {
    const { parentPath = "/flash-route" } = props;
    const { id } = useParams();
    const [open, setOpen] = useState(false);
    const [drawerTitle, setDrawerTitle] = useState("");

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
            title: 'Plans',
            path: `/operation/plans${parentPath}`,
            active: false
        },
        {
            title: 'Info',
            path: `/operation/plans${parentPath}/order-details/${id}/plans-summary`,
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

    // Central location (Iraq) prop varibale mapCenter
    const center: MapCenterLocationType = {
        lat: 34.584579887040746,
        lng: 44.947266377998695,
    };

    // Central location (Iraq) "locationList"
    const locations: MapLocationType[] = [
        {
            id: 1,
            lat: 35.566864,
            lng: 45.416107,
            name: 'HC48+4QG, Sulaymaniyah, Sulaymaniyah Governorate, Iraq',
            label: 'HC48+4QG',
        },
        {
            id: 2,
            lat: 34.89086495733493,
            lng: 44.61263974329558,
            name: 'Tuz Khurma, Saladin Governorate, Iraq',
            label: 'Tuz Khurma',
        },
        {
            id: 3,
            lat: 34.24457013861052,
            lng: 44.36677530321266,
            name: 'Al-Daur, Saladin Governorate, Iraq',
            label: 'Al-Daur',
        },
        {
            id: 4,
            lat: 33.312805,
            lng: 44.361488,
            name: '888P+WJM, Baghdad, Baghdad Governorate, Iraq',
            label: '888P+WJM',
        },
    ];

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
                    <MappedOutMapTable dataList={UserData} />
                </div>
                <div className="mt-1 mb-2 mx-2">
                    <FromToGMap
                        mapCenter={center}
                        locationList={locations}
                    />
                    <div className="flex-wrap gap-2 px-2 rounded-md border-b-0 custom-b-shadow mt-3">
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
                <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(true, "Add")}>Add</button>
                <button className="btn btn-sm btn-outline btn-danger text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(true, "Remove")}>Remove </button>
                <button className="btn btn-sm btn-outline btn-success text-center mx-2 mt-1 min-w-[140px] items-center justify-center text-base" onClick={() => toggleDrawer(true, "Assign Driver")}>Assign Driver</button>
                <button className="btn btn-sm btn-outline btn-danger text-center mx-2 mt-1 min-w-[140px] items-center justify-center text-base" onClick={() => toggleDrawer(true, "Cancel Plan")}>Cancel Plan</button>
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
                            <Textarea className="bg-neutral-100" />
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

export default PlanMap;



