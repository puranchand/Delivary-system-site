import { BreadcrumbTypes, Drawer } from "@/components";
import { Textarea } from "@/components/ui/textarea";
import { MappedOutMapTable } from "@/pages/network/user-table/team-crew/blocks/users/MappedOutMapTable";
import FromToGMap from "@/proway/components/FromToGMap";
// import { ProfileActivityContent } from "@/pages/public-profile/activity";
import { Grid } from "@/proway/components/Grid";
import { IAboutTable, OrderCardTypes, OrderDetailCard } from "@/proway/components/OrderDetailCard";
import OrderDetailWrapper from "@/proway/components/OrderDetailWrapper";
import SmallCard from "@/proway/components/SmallCard";
import { toAbsoluteUrl, isEven } from "@/utils";
import { useState } from "react";
import { useParams } from "react-router-dom";
import UserData from "@/proway/data/UserMappedOutMapData.json"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import InnerScrollDiv from "@/proway/components/InnerScrollDiv";
import { toast } from "sonner";


interface INavbarMenuItem {
    title: string;
    path: any;
}

interface DrawerDataType {
    label: string;
    value: any;
}

interface INavbarMenuItems extends Array<INavbarMenuItem> { }

const UnAssignData: OrderCardTypes = [
    { label: 'Operation ID', value: '27-1973-05' },
    { label: 'Order ID', value: '545-866-888' },
    { label: 'Collection Required', value: 'Yes' },
    { label: 'Order Status', value: 'Placed' },
    { label: 'Courier Zone', value: 'In-City' },
    { label: 'Date', value: '24-10-2024 14:15:00' },
    { label: 'Signature Required:', value: 'Yes' },
    { label: '2FA', value: 'No' },
];

const ChangeDriverData: Array<DrawerDataType> = [
    { label: 'Mapped Out ID', value: '05-276-25' },
    { label: 'Plan ID', value: '01-256-88' },
    { label: 'Operation ID', value: '27-1973-05' },
    { label: 'No. of Items', value: '5' },
    { label: 'No.delivered of Items', value: '3' },
    { label: 'No.Undelivered of Items', value: '2' },

    { label: 'Estimated Distance', value: '15km' },
    { label: 'ETA(HH:MM)', value: '01:00' },
    { label: 'Total Weight', value: '14 kg' },
    { label: 'Type Of Vehicle', value: 'Car' },
    { label: 'Courier Zone', value: 'International' },
    {
        label: 'Start Point',
        value: <div className="flex flex-col gap-0.5">
            <a href={"https://maps.app.goo.gl/KGc2bekJXrF6py146"} target='_blank' className="text-sm font-medium hover:text-primary-active mb-px whitespace-nowrap">
                <span className='min-w-12 inline-block'>{"Kurdistan Region, Iraq"}</span>
                <img src={toAbsoluteUrl('/media/app/link-icon.svg')} className='w-auto h-17 inline-block mx-2' alt="link-icon" />
            </a>
        </div>
    },
    {
        label: 'End Point',
        value: <div className="flex flex-col gap-0.5">
            <a href={"https://maps.app.goo.gl/KGc2bekJXrF6py146"} target='_blank' className="text-sm font-medium hover:text-primary-active mb-px whitespace-nowrap">
                <span className='min-w-12 inline-block'>{"Unnamed Road, Turaq, Iraq"}</span>
                <img src={toAbsoluteUrl('/media/app/link-icon.svg')} className='w-auto h-17 inline-block mx-2' alt="link-icon" />
            </a>
        </div>
    },
];

const MappedOutInternatinalLogs = (props: any) => {
    const { parentPath = "/international" } = props;
    const { id } = useParams();
    const [open, setOpen] = useState(false);
    const [openDriverDrawer, setOpenDriverDrawer] = useState(false);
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

    const toggleDriverDrawer = (value: boolean, title: string = "") => {
        setOpenDriverDrawer(value)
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

    const itemInfo: OrderCardTypes = [
        { label: 'Plan created at', value: '22-11-2024 14:35' },
        { label: 'Mapped Out created at', value: '23-11-2024 08:30' },
        // { label: '', value: '' },
        // { label: '', value: '' },
    ]

    const renderTable = (table: IAboutTable, index: number) => {
        return (
            <tr key={index} className="border-dashed border-2 border-x-0 border-grey-700 divide-x-0 h-[37px]">
                <td className="text-sm text-gray-600 py-2 pe-1">{table.label}</td>
                <td
                    className="text-sm text-gray-900 py-2 text-right"
                    dangerouslySetInnerHTML={{ __html: table.value }}
                />
            </tr>
        );
    };

    const renderContent = () => {
        return (
            <div className={" border-0"}>
                <div className=" pt-4 pb-3 px-0">
                    <table className="table-auto w-full">
                        <tbody>
                            {itemInfo?.length ? itemInfo.map((table: IAboutTable, index: number) => {
                                return renderTable(table, index);
                            }) : []}
                        </tbody>
                    </table>
                </div>
            </div>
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
                <button className="btn btn-sm btn-outline btn-danger text-center mx-2 mt-1 min-w-[140px] items-center justify-center text-base" onClick={() => toggleDriverDrawer(true, "Change Driver ")}>Change Driver </button>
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
                    <InnerScrollDiv heigth='calc(100vh - 115px)'>
                        <div>
                            <OrderDetailCard
                                className="border-0 mx-2 px-2 custom-b-shadow rounded-lg"
                                detailList={ChangeDriverData}
                            />
                            <div className="flex-wrap gap-2 px-0 border-b-0 mt-2 mx-2">
                                <div className="text-sm text-gray-600 pb-2 px-2 pe-1">
                                    {"Notes"}
                                </div>
                                <div className="px-2">
                                    <Textarea className="bg-neutral-100" placeholder="Type here" />
                                </div>
                            </div>
                        </div>
                    </InnerScrollDiv>
                    <div className="flex justify-between gap-2 px-0 border-b-0 mt-2 px-2 w-full bottom-5 absolute">
                        <button className="btn btn-sm btn-outline btn-secondary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(false)}>Cancel</button>
                        <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => handleSubmit(false, drawerTitle)}>Submit</button>
                    </div>
                </div>
            </Drawer>
            <Drawer anchor={"right"} className="opration-details-drawer" open={openDriverDrawer} onClose={() => toggleDriverDrawer(false)}>
                <div className="">
                    <div className="flex-wrap gap-2 px-0 border-b-0">
                        <h3 className="card-title font-medium text-2xl my-2 mx-4">
                            {"Change Driver"}
                        </h3>
                    </div>
                    <InnerScrollDiv heigth='calc(100vh - 115px)'>
                        <div>
                            <OrderDetailCard
                                className="border-0 mx-2 px-2 custom-b-shadow rounded-lg"
                                detailList={ChangeDriverData}
                            />
                            <div className="flex-wrap gap-2 px-0 border-b-0 mt-2 mx-2">
                                <div className="text-sm text-gray-600 pb-2 px-2 pe-1">
                                    {"Driver"}
                                </div>
                                <Grid mdCol='3' lgCol='3' xlCol='3' gap='2' lgGap="2" className="px-2 py-2 pe-1 overflow-x-hidden bg-neutral-100 rounded-s text-sm">
                                    <div className="px-0 text-center">
                                       <span className="h-2 w-2 bg-lime-500 rounded-full inline-block whitespace-nowrap"></span> Kemal Solomon
                                    </div>
                                    <div className="px-0 text-center">
                                        Free
                                    </div>
                                    <div className="px-2 text-right">
                                        2km
                                    </div>
                                </Grid>

                            </div>
                            <div className="flex-wrap gap-2 px-0 border-b-0 mt-2 mx-2">
                                <div className="text-sm text-gray-600 pb-2 px-2 pe-1">
                                    {"Notes"}
                                </div>
                                <div className="px-0">
                                    <Textarea className="bg-neutral-100" placeholder="Type here" />
                                </div>
                            </div>
                        </div>
                    </InnerScrollDiv>
                    <div className="flex justify-between gap-2 px-0 border-b-0 mt-2 px-2 w-full bottom-5 absolute">
                        <button className="btn btn-sm btn-outline btn-secondary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDriverDrawer(false)}>Cancel</button>
                        <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => handleSubmit(false, "Change Driver")}>Submit</button>
                    </div>
                </div>
            </Drawer>
        </OrderDetailWrapper>
    )
}

export default MappedOutInternatinalLogs;



