/* eslint-disable prettier/prettier */
import React, { Fragment, useEffect, useState } from 'react'
// import OperationHeader from '../components/OperationHeader';
// import { NetworkUserTableTeamCrewPage } from '@/pages/network/user-table/team-crew/NetworkUserTableTeamCrewPage';
// import clsx from 'clsx';
import {
    // Outlet, Route, Routes, useLocation, 
    useNavigate
} from 'react-router';

import { Container, KeenIcon } from '@/components';
import { BreadcrumbTypes } from '@/components/menu';
// import { useMenus } from '@/providers';
// import { NavbarMenu } from '@/layouts/demo5';
// import { Navbar } from '../components/OperationNav';
// import OperationWrapper from '../components/OperationWrapper';
// import CustomBreadCrumbs from '../components/CustomBreadCrumbs';
// import { PageMenu, ProfileTeamsPage } from '@/pages/public-profile';
// import { NavbarActions, NavbarDropdown } from '@/partials/navbar';
// import OperationPlans from './OperationPlans';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useResponsive } from '@/hooks';
import CustomBreadCrumbs from '@/proway/components/CustomBreadCrumbs';
import { Navbar } from '@/proway/components/OperationNav';
import OperationWrapper from '@/proway/components/OperationWrapper';

interface INavbarMenuItem {
    title: string;
    path: string;
}

interface INavbarMenuItems extends Array<INavbarMenuItem> { }

const routeConfig: BreadcrumbTypes = [
    {
        title: 'Operation',
        path: 'operation/order-processing/flash-route',
        active: false,

    },
    {
        title: 'Order Processing',
        path: '/operation/order-processing/flash-route',
        active: true
    },
]

const dataItems: INavbarMenuItems = [
    {
        title: 'Flash Route',
        path: '/operation/order-processing/flash-route',
    },
    {
        title: 'Batch Route',
        path: '/operation/order-processing/batch-route',
    },
    {
        title: 'Domestic',
        path: '/operation/order-processing/domestic',
    },
    {
        title: 'International',
        path: '/operation/order-processing/international',
    },
];


const DemoOperation = (props: any) => {
    const { pageTitle = "Order Processing", totalCount = 0, breadcrumbRoutes = [...routeConfig], navRoutes = [...dataItems] } = props;
    // const navigate = useNavigate();
    // const [activeTab, setActiveTab] = useState('/operation/order-processing/flash-route')
    // const desktopMode = useResponsive('up', 'lg');
    // const mobileMode = useResponsive('down', 'lg');
    const [showFilter, setShowFilter] = useState(false);

    const toggleDisplayFilters = () => {
        setShowFilter(!showFilter)
    }

    const renderfilterTab = () => {
        return (
            <div className='card card-header gap-2 border-b-0 px-5 items-start custom-b-shadow mt-4'>
                <div className={"flex flex-wrap gap-2 lg:gap-5 opder-processing-opt"}>
                    <div className="flex flex-wrap gap-2.5">
                        <Select defaultValue="">
                            <SelectTrigger className="w-60" size="sm">
                                <SelectValue placeholder="City" />
                            </SelectTrigger>
                            <SelectContent className="w-60">
                                <SelectItem value="CHD">CHD</SelectItem>
                                <SelectItem value="disabled">MOHALI</SelectItem>
                            </SelectContent>
                        </Select>

                        <Select defaultValue="">
                            <SelectTrigger className="w-60" size="sm">
                                <SelectValue placeholder="Area" />
                            </SelectTrigger>
                            <SelectContent className="w-60">
                                <SelectItem value="CHD">CHD</SelectItem>
                                <SelectItem value="DELHI">DELHI</SelectItem>
                            </SelectContent>
                        </Select>

                        <Select defaultValue="Collection Required">
                            <SelectTrigger className="w-60" size="sm">
                                <SelectValue placeholder="Select Collection Type" />
                            </SelectTrigger>
                            <SelectContent className="w-60">
                                <SelectItem value="Collection Required">Collection Required</SelectItem>
                                <SelectItem value="Collection Not Required">Collection Not Required</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="flex flex-wrap gap-2.5 mt-4 w-full justify-end">
                    <button className="btn btn-sm btn-outline btn-light" onClick={toggleDisplayFilters}>
                        Clear
                    </button>
                    <button className="btn btn-sm btn-outline btn-primary" onClick={toggleDisplayFilters}>
                        Search
                    </button>
                </div>
            </div>
        )
    }

    return (
        <OperationWrapper>
            <div className='px-3'>
                <Container>
                    <div className='px-0 flex flex-row justify-between items-baseline'>
                        <CustomBreadCrumbs data={breadcrumbRoutes} className="flex-1" />
                        <h3 className="flex card-title font-medium text-2xl flex-1 justify-center">
                            {pageTitle}
                        </h3>

                        <div className={"flex justify-end flex-wrap gap-2 lg:gap-5 flex-1"}>
                            <button className="btn btn-sm btn-outline btn-primary" onClick={toggleDisplayFilters}>
                                <KeenIcon icon="filter" />
                                Filter
                            </button>
                        </div>
                    </div>
                    {/* <div className='mt-4 mb-8'> */}
                    {/* <div className="card-header flex-wrap gap-2 px-0 border-b-0">
                            <h3 className="card-title font-medium text-2xl">
                                {pageTitle}
                                
                            </h3>

                            <div className={"flex flex-wrap gap-2 lg:gap-5"}>
                                <button className="btn btn-sm btn-outline btn-primary" onClick={toggleDisplayFilters}>
                                    <KeenIcon icon="filter" />
                                    Filter
                                </button>
                            </div>
                        </div> */}
                    {showFilter ? renderfilterTab() : ""}
                    {/* </div> */}
                    <Navbar data={navRoutes} classes="bg-[--tw-header-bg] dark:bg-[--tw-header-bg-dark] border-y border-t-gray-200 border-b-gray-200 mb-0 mt-4" />
                </Container>
                <>
                    {props.children}
                </>
            </div>
        </OperationWrapper>
    )
}

export default DemoOperation;