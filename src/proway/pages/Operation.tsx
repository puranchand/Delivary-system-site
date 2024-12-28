import React, { Fragment, useEffect, useState } from 'react'
import OperationHeader from '../components/OperationHeader';
import { NetworkUserTableTeamCrewPage } from '@/pages/network/user-table/team-crew/NetworkUserTableTeamCrewPage';
import clsx from 'clsx';
import { Outlet, Route, Routes, useLocation, useNavigate } from 'react-router';

import { Container, KeenIcon } from '@/components';
import { BreadcrumbTypes } from '@/components/menu';
import { useMenus } from '@/providers';
// import { NavbarMenu } from '@/layouts/demo5';
import { Navbar } from '../components/OperationNav';
import OperationWrapper from '../components/OperationWrapper';
import CustomBreadCrumbs from '../components/CustomBreadCrumbs';
import { PageMenu, ProfileTeamsPage } from '@/pages/public-profile';
import { NavbarActions, NavbarDropdown } from '@/partials/navbar';
import OperationPlans from './OperationPlans';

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


const Operation = (props:any) => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('/operation/order-processing/flash-route')

    return (
        <OperationWrapper>
            <div className='px-3'>
                <div className='ml-7'>
                    <CustomBreadCrumbs data={routeConfig} />
                </div>
                <div className='mt-4 '>
                    <div className=''>

                    </div>
                    <div className=''>

                    </div>
                </div>
                <Navbar data={dataItems} />
                <>
                    {props.children}
                </>
            </div>
        </OperationWrapper>
    )
}

export default Operation;