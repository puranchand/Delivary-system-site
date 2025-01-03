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
import { Navbar } from '../components/OperationNav';
import OperationWrapper from '../components/OperationWrapper';
import CustomBreadCrumbs from '../components/CustomBreadCrumbs';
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

interface INavbarMenuItem {
    title: string;
    path: string;
}

interface INavbarMenuItems extends Array<INavbarMenuItem> { }

const routeConfig: BreadcrumbTypes = [
    {
        title: 'Operation',
        path: '',
        active: false,

    },
    {
        title: 'Order Processing',
        path: '/operation/order-processing',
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


const Operation = (props: any) => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('/operation/order-processing/flash-route')
    const desktopMode = useResponsive('up', 'lg');
    const mobileMode = useResponsive('down', 'lg');

    return (
        <OperationWrapper>
            <div className='px-3'>
                <Container>
                <div className='px-0'>
                    <CustomBreadCrumbs data={routeConfig} />
                </div>
                <div className='mt-4 mb-8'>
                    <div className="card-header flex-wrap gap-2 px-0 border-b-0">
                        <h3 className="card-title font-medium text-2xl">
                            Order Processing
                            <p className='text-sm'>Total: 25</p>
                        </h3>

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
                    </div>
                </div>
                <Navbar data={dataItems} classes="bg-[--tw-header-bg] dark:bg-[--tw-header-bg-dark] border-y border-t-gray-200 border-b-gray-200 mb-5 lg:mb-10" />
                </Container>
                <>
                    {props.children}
                </>
            </div>
        </OperationWrapper>
    )
}

export default Operation;