// import React from "react";
// import { Container } from "@/components/container";
import { BreadcrumbTypes, Drawer } from "@/components";
import { Textarea } from "@/components/ui/textarea";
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
import { Navbar } from "./OperationNav";
import InnerScrollDiv from "./InnerScrollDiv";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { PlanDetailTable } from "@/pages/network/user-table/team-crew/blocks/users/PlanDetailTable";
import DragDrop from "./DragAndDrop/DragDrop";
import UsersData from '@/proway/data/UserSortTableData.json';

const OrderProductType: OrderCardTypes = [
    { label: 'Total Weight:', value: '50 kg' },
    { label: 'Number of Stops:', value: '4' },
    { label: 'Estimated Distance:', value: '8km' },
    { label: 'ETA:', value: '01:25' },
];

interface INavbarMenuItem {
    title: string;
    path: string;
}

interface INavbarMenuItems extends Array<INavbarMenuItem> { }

const PlanDetails = (props: any) => {
    const { parentPath = "/flash-route", handleCancel } = props;
    //   const { pathname } = useLocation();

    const [isOpen, setIsOpen] = useState(false)
    const [open, setOpen] = useState(false)
    const { id } = useParams();

    const [drawerTitle, setDrawerTitle] = useState("");

    const toggleDrawer = (value: boolean, title: string = "") => {
        setOpen(value)
        setDrawerTitle(title)
    }
 

    // const itemInfo: OrderCardTypes = [
    //     { label: 'Title', value: 'Large letter' },
    //     { label: 'Dimensions', value: '10 x 13 x 12' },
    //     { label: 'Weight', value: '750g' },
    //     { label: 'Price​', value: '1.55$' },
    // ]

    const renderContent = () => {
        return (
            <div className="flex relative w-full mb-2">
                <div className='mt-1 mb-2 lg:w-[40%] h-full'>
                    <div className="flex flex-wrap justify-between gap-2 px-0 border-b-0 mt-2 mb-4 items-center">
                        <h3 className="card-title font-medium text-2xl">
                            {"Orders"}
                        </h3>
                        <div className="flex  gap-2 px-0 border-b-0  mx-2 bottom-0 relative bg-white">
                            <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => handleCancel(false)}>Add</button>
                            <button className="btn btn-sm btn-outline btn-danger text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => handleCancel(false)}>{"Remove"}</button>
                        </div>
                    </div>
                    <DragDrop data={UsersData}/>
                </div>
                <div className='mt-1 mb-2 lg:w-[60%] h-full'>
                    <InnerScrollDiv className="mt-6 mb-4" heigth={`calc(100vh - 260px)`}>
                        <img src={toAbsoluteUrl('/media/app/map-img.png')} alt="map" className="w-full" />
                        {/* <FromToGMap /> */}
                    </InnerScrollDiv>
                </div>
            </div>
        )
    }

    return (
        <div className="px-4">
            <div className=''>
                <Grid className="w-full py-2" xlCol="3" lgCol="3" mdCol="3">
                    <div className="plan-detail-top d-inline-block border-b-0 flex justify-start items-center">
                        <h3 className="card-title font-medium text-2xl my-2">
                            {"Plan preview"}
                        </h3>
                    </div>
                    <div className="flex flex-wrap gap-2.5 justify-center lg:justify-end items-center">
                        <div className="flex items-center">
                            <Select defaultValue="Motorcycle">
                                <SelectTrigger className="w-60" size="sm">
                                    <SelectValue placeholder="City" />
                                </SelectTrigger>
                                <SelectContent className="w-60">
                                    <SelectItem value="Motorcycle">Motorcycle</SelectItem>
                                    <SelectItem value="Car">Car</SelectItem>
                                    <SelectItem value="Bycycle">Car</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="flex justify-end items-center">
                        <div className="d-inline-block text-left">
                            <img src={toAbsoluteUrl("/media/app/delivary-guy.svg")} alt="delivery-guy" />
                        </div>
                        <div className="d-inline-block text-center">
                            <div className="text-sm text-gray-600 pb-1 pe-1 text-center">{"Capacity"}</div>
                            <h3 className="card-title font-medium text-2xl my-2 mx-4">
                                {"40 liters"}
                            </h3>
                            <button className="btn btn-sm btn-outline btn-info text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(true, "Cancel")}>Loading</button>
                        </div>
                        <OrderDetailCard
                            className="border-0 mx-2 px-2  rounded-lg min-w-[200px]"
                            detailList={OrderProductType}
                        />
                    </div>
                </Grid>
                <>
                    <div className="w-full h-full">
                            {renderContent()}
                        <div className="flex justify-end gap-2 px-0 border-b-0 mt-2 mx-2 bottom-0 relative w-full bg-white min-h-[60px]">
                            <button className="btn btn-sm btn-outline btn-secondary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => handleCancel(false)}>Cancel</button>
                            <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => handleCancel(false)}>{"Create Plan"}</button>
                        </div>

                    </div>

                </>
            </div>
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
                    <div className="flex justify-between gap-2 px-0 border-b-0 mt-2 mx-2 bottom-5 absolute">
                        <button className="btn btn-sm btn-outline btn-secondary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(false)}>Cancel</button>
                        <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(false)}>{drawerTitle}</button>
                    </div>
                </div>
            </Drawer>
        </div>


    )
}

export default PlanDetails;



