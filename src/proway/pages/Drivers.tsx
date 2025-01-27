import React, { useState } from 'react'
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
import CustomersData from '../data/CustomersData.json';
import { DriversTable } from '../tables/DriversTable';

const CustomerDataList:any = CustomersData.customerList

const breadcrumbRoutes: BreadcrumbTypes = [
    {
        title: 'Drivers',
        path: '/drivers',
        active: true,
    },
]

const dataType = [
    {
        driver: "Olvera Nules",
        vehicleType: "Car"
    },
    {
        driver: "Roman Nules",
        vehicleType: "Truck"
    }
]

const VehicleInfoList = VehicleData.map((vehicle: any) => {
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

const Drivers = () => {
    const mobileMode = useResponsive('down', 'sm');
    const [searchInput, setSearchInput] = useState("");

    const handleSearch = (e: any) => {
        e.preventDefault()
        setSearchInput(e.target.value)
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
                                    {"Driver List"}
                                    <p className='text-sm mt-1'>Total: {CustomerDataList.length}</p>
                                </h3>

                                {/* <div className={"flex flex-wrap gap-4 lg:gap-6"}>
                                    <div className="flex flex-wrap gap-1 mt-1">
                                        <Select defaultValue="">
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
                                        <Select defaultValue="">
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
                                </div> */}

                                    {/* <button className="btn btn-sm btn-outline btn-secondary" >
                                        <KeenIcon icon="magnifier" />
                                        Search
                                    </button> */}
                            </div>
                        </div>
                    </div>
                </Container>
                <Separator />
                {/* <InnerScrollDiv heigth='calc(100vh - 130px)'>
                    <Container className='mt-8 mb-2'>
                        <Grid gap='5' lgGap='5' col='1' smCol='1' mdCol='1' lgCol='2' xlCol='2'>
                            {VehicleInfoList.map((vehicle: any) => {
                                return (
                                    renderVehicleInfo(vehicle)
                                )
                            })}
                        </Grid>
                    </Container>
                </InnerScrollDiv> */}

                <Container>
                    <DriversTable gotoDetailRoutePrefix="/drivers" dataList={CustomerDataList} />
                </Container>
            </div>
        </div>
    )
}

export default Drivers;