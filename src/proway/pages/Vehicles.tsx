import React, { useEffect, useState } from 'react'
// import OperationHeader from './OperationHeader';
// import { NetworkUserTableTeamCrewPage } from '@/pages/network/user-table/team-crew/NetworkUserTableTeamCrewPage';
// import Breadcrumbs from '@mui/material/Breadcrumbs';
// import { NavbarMenu } from '@/layouts/demo5';
// import { Navbar } from './OperationNav';
import { useResponsive } from '@/hooks';
import { BreadcrumbTypes, Container, KeenIcon } from '@/components';
import CustomBreadCrumbs from '../components/CustomBreadCrumbs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Grid } from '../components/Grid';
import { OrderCardTypes, OrderDetailCard } from '../components/OrderDetailCard';
import { toAbsoluteUrl } from '@/utils';
import VehicleData from "../data/Vehicles.json";
import InnerScrollDiv from '../components/InnerScrollDiv';

const breadcrumbRoutes: BreadcrumbTypes = [
    {
        title: 'Vehicles',
        path: 'vehicles',
        active: false,
    },
]

const dataType = [
    {
        driver: "Olvera Nules",
        vehicleType: "Car"
    },
    {
        driver: "Roman Nules",
        vehicleType: "Mini Truck"
    },
    {
        driver: "Olvera Nules 1",
        vehicleType: "Heavy Truck"
    },
    {
        driver: "Olvera Nules 2",
        vehicleType: "Truck"
    },
]

const VehicleInfoList:any = VehicleData.map((vehicle: any) => {
    return {
        ...vehicle,
        data: vehicle.data.map((val: any) => {
            if (val.label === "Registration Photo") {
                val.value = <span className='primary-text underline'>{val.value}</span>
            }
            if (val.label === "Driver Name") {
                val.value = <span className='primary-text underline'>{val.value}</span>
            }

            return { ...val }
        })
    }
})

console.log(VehicleInfoList, "VehicleInfoList999")

const Vehicles = () => {
    const mobileMode = useResponsive('down', 'sm');
    const [searchInput, setSearchInput] = useState("");
    const [infoList, setInfoList] = useState([]);

    useEffect(() => {
        if(!infoList?.length){
            setInfoList(VehicleInfoList)
        }
    }, [])


    const handleSearch = (e: any) => {
        e.preventDefault()
        setSearchInput(e.target.value)
        const updatedlist: any = VehicleInfoList.filter((val: any) => (
            val?.type?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
            val?.driver?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase())
        ));
        setInfoList(updatedlist)
    }

    const handleValueChange = (type:string, value:any) => {
        const updatedlist: any = VehicleInfoList.filter((val: any) => ( val?.[type] === value ));
        setInfoList(updatedlist)
    }

    const renderVehicleInfo = (data: any) => {
        return (
            <div className='max-w-600 w-100'>
                <OrderDetailCard
                    className="border-0 custom-b-shadow h-auto mb-2"
                    withIcon={true}
                    iconClass="max-w-[95px] w-auto"
                    iconSrc={toAbsoluteUrl(data.image)}
                    detailList={data.data}
                />
            </div>
        )
    }

    return (
        <div className={`vehicle-wrapper w-full ${mobileMode ? 'mt-4' : 'mt-2'}`}>
            <div className='w-full z-10'>
                <Container>
                    <CustomBreadCrumbs data={breadcrumbRoutes} />
                    <div className='w-full h-full'>
                        <div className='top-header-div mt-4 mb-2'>
                            <div className="card-header pt-0 flex-wrap gap-2 px-0 border-b-0">
                                <h3 className="card-title font-medium text-2xl leading-4">
                                    {"Vehicle"}
                                    <p className='text-sm mt-1'>Total: {"230"}</p>
                                </h3>

                                <div className={"flex flex-wrap gap-4 lg:gap-6"}>
                                    <div className="flex flex-wrap gap-1 mt-1">
                                        <Select defaultValue="" onValueChange={(value:any) => handleValueChange("type", value)}>
                                            <SelectTrigger className="w-44" size="sm">
                                                <SelectValue placeholder="Select Vehicle Type" />
                                            </SelectTrigger>
                                            <SelectContent className="w-44">
                                                {dataType.map((user: any, i: number) => {
                                                    return (
                                                        <SelectItem key={i} value={user.vehicleType}>
                                                            {user.vehicleType}
                                                        </SelectItem>
                                                    )
                                                })}

                                            </SelectContent>
                                        </Select>
                                        <Select defaultValue="" onValueChange={(value:any) => handleValueChange("driver", value)}>
                                            <SelectTrigger className="w-44" size="sm">
                                                <SelectValue placeholder="Select Driver" />
                                            </SelectTrigger>
                                            <SelectContent className="w-44">
                                                {dataType.map((user: any, i: number) => {
                                                    return (
                                                        <SelectItem key={i} value={user.driver}>
                                                            {user.driver}
                                                        </SelectItem>
                                                    )
                                                })}
                                            </SelectContent>
                                        </Select>
                                        <div className="flex">
                                            <label className="input input-sm">
                                                <KeenIcon icon="magnifier" />
                                                <input
                                                    type="text"
                                                    placeholder="Search"
                                                    value={searchInput}
                                                    onChange={(e) => handleSearch(e)}
                                                />
                                            </label>
                                        </div>
                                    </div>
                                    {/* <button className="btn btn-sm btn-outline btn-secondary" >
                                        <KeenIcon icon="magnifier" />
                                        Search
                                    </button> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
                <Separator />
                <InnerScrollDiv heigth='calc(100vh - 130px)'>
                    <Container className='mt-8 mb-2'>
                        <Grid gap='5' lgGap='5' col='1' smCol='1' mdCol='1' lgCol='2' xlCol='2'>
                            {infoList.map((vehicle: any) => {
                                return (
                                    renderVehicleInfo(vehicle)
                                )
                            })}
                        </Grid>
                    </Container>
                </InnerScrollDiv>
            </div>
        </div>
    )
}

export default Vehicles;