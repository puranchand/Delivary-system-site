import React, { useState } from 'react'
import { useResponsive } from '@/hooks';
import { BreadcrumbTypes, Container } from '@/components';
import CustomBreadCrumbs from '../components/CustomBreadCrumbs';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
// import { Grid } from '../components/Grid';
// import { OrderCardTypes, OrderDetailCard } from '../components/OrderDetailCard';
// import { toAbsoluteUrl } from '@/utils';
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

const Drivers = () => {
    const mobileMode = useResponsive('down', 'sm');
    // const [searchInput, setSearchInput] = useState("");

    // const handleSearch = (e: any) => {
    //     e.preventDefault()
    //     setSearchInput(e.target.value)
    // }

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
                <Separator className='my-2' />
                <InnerScrollDiv heigth='calc(100vh - 130px)'>
                    <Container>
                    <DriversTable gotoDetailRoutePrefix="/drivers" dataList={CustomerDataList} />
                </Container>
                </InnerScrollDiv>
            </div>
        </div>
    )
}

export default Drivers;