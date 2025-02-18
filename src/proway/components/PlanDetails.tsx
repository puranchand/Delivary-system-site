// import React from "react";
// import { Container } from "@/components/container";
import { BreadcrumbTypes, Drawer } from "@/components";
import { Textarea } from "@/components/ui/textarea";
import { useResponsive } from "@/hooks";
import { About } from "@/pages/public-profile/profiles/default";
import FromToGMap, { MapCenterLocationType, MapLocationType } from "@/proway/components/FromToGMap";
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
// import {
//     Select,
//     SelectContent,
//     SelectItem,
//     SelectTrigger,
//     SelectValue,
// } from '@/components/ui/select';
import { PlanDetailTable } from "@/pages/network/user-table/team-crew/blocks/users/PlanDetailTable";
import DragDrop from "./DragAndDrop/DragDrop";
import UsersData from '@/proway/data/UserSortTableData.json';
import MenuItem from '@mui/material/MenuItem';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import { toast } from "sonner";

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
    const [selectedOrder, setSelectedOrder] = useState('');

    const handleChange = (event: SelectChangeEvent) => {
        setSelectedOrder(event.target.value);
    };
    const { id } = useParams();

    const [drawerTitle, setDrawerTitle] = useState("");

    const toggleDrawer = (value: boolean, title: string = "") => {
        setOpen(value)
        setDrawerTitle(title)
    }

    const handleSubmit = (value:boolean, title:string) => {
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


    const handleRemove = () => {

    }

    const renderContent = () => {
        return (
            <InnerScrollDiv className="mt-6 mb-4" heigth={`calc(100vh - 220px)`}>
                <div className="flex relative w-full mb-2">
                    <div className='mt-1 mb-2 lg:w-[40%] h-full'>
                        <div className="flex flex-wrap justify-between gap-2 px-0 border-b-0 mt-2 mb-4 items-center">
                            <h3 className="card-title font-medium text-2xl">
                                {"Orders"}
                            </h3>
                            <div className="flex  gap-2 px-0 border-b-0  mx-2 bottom-0 relative bg-white">
                                <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(true, "Include")}>Add</button>
                                <button className="btn btn-sm btn-outline btn-danger text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => handleRemove()}>{"Remove"}</button>
                            </div>
                        </div>
                        <DragDrop data={UsersData} />
                    </div>
                    <div className='mt-1 mb-2 lg:w-[60%] h-full'>
                        {/* <img src={toAbsoluteUrl('/media/app/map-img.png')} alt="map" className="w-full" /> */}
                        <FromToGMap
                            height="400px"
                            mapCenter={center}
                            locationList={locations}
                        />
                    </div>
                </div>
            </InnerScrollDiv>
        )
    }

    return (
        <div className="px-4 overflow-hidden">
            <div className=''>
                <Grid className="w-full py-2" xlCol="3" lgCol="3" mdCol="3">
                    <div className="plan-detail-top d-inline-block border-b-0 flex justify-start items-center">
                        <h3 className="card-title font-medium text-2xl my-2">
                            {"Plan preview"}
                        </h3>
                    </div>
                    <div className="flex flex-wrap gap-2.5 justify-center lg:justify-end items-center">
                        <div className="flex items-center">
                            {/* <Select defaultValue="">
                                <SelectTrigger className="w-60" size="sm">
                                    <SelectValue placeholder="Search vehicle" />
                                </SelectTrigger>
                                <SelectContent className="w-60">
                                    <SelectItem value="Motorcycle">Motorcycle</SelectItem>
                                    <SelectItem value="Car">Car</SelectItem>
                                    <SelectItem value="Bycycle">Car</SelectItem>
                                </SelectContent>
                            </Select> */}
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
                            <button className="btn btn-sm btn-outline btn-info text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base">Loading</button>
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
                            <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => props.handleSubmit()}>{"Create Plan"}</button>
                        </div>
                    </div>
                </>
            </div>
            <Drawer anchor={"right"} className="opration-details-drawer" open={open} onClose={() => toggleDrawer(false)}>
                <div className="">
                    <div className="flex-wrap gap-2 px-0 border-b-0">
                        <h3 className="card-title font-medium text-2xl my-2 px-4">
                            {drawerTitle}
                        </h3>
                    </div>
                    <div className="flex-wrap gap-2 border-b-0 mt-2 px-4">
                        <div className="flex items-center w-full relative ">
                            <FormControl sx={{ minWidth: "100%", margin: 0 }}>
                                <Select
                                    value={selectedOrder}
                                    onChange={handleChange}
                                    displayEmpty
                                    inputProps={{ 'aria-label': 'Without label' }}
                                >
                                    <TextField className="w-full mb-2 h-[64px]" sx={{ margin: '0 0 10px 0', padding: '4.5px 14px' }} placeholder="Type here" />

                                    {UsersData.map((val: any) => {
                                        return <MenuItem value={val.orderId}>{val.orderId}</MenuItem>
                                    })}
                                </Select>
                            </FormControl>
                        </div>
                    </div>
                    <div className="flex justify-between gap-2 px-0 border-b-0 mt-2 px-2 bottom-5 absolute w-full">
                        <button className="btn btn-sm btn-outline btn-secondary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(false)}>Cancel</button>
                        <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => handleSubmit(false, drawerTitle)}>{"Submit"}</button>
                    </div>
                </div>
            </Drawer>
        </div>


    )
}

export default PlanDetails;



