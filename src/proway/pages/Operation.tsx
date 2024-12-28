import React, { Fragment, useState } from 'react'
import OperationHeader from '../components/OperationHeader';
import { NetworkUserTableTeamCrewPage } from '@/pages/network/user-table/team-crew/NetworkUserTableTeamCrewPage';
import clsx from 'clsx';
import { useLocation } from 'react-router';

import { KeenIcon } from '@/components';
import { BreadcrumbTypes } from '@/components/menu';
import { useMenus } from '@/providers';
// import { NavbarMenu } from '@/layouts/demo5';
import { Navbar } from '../components/OperationNav';
import OperationWrapper from '../components/OperationWrapper';
import CustomBreadCrumbs from '../components/CustomBreadCrumbs';

const routeConfig: BreadcrumbTypes = [
    {
        title: 'Operation',
        path: '/operation',
    },
    {
        title: 'Order Processing',
        path: '/operation/order-processing'
    },
]


const Operation = () => {
    const [activeTab, setActiveTab] = useState("")

    
   
    return (
        <OperationWrapper>
            <div className=''>
                <div className='ml-7'>
                    <CustomBreadCrumbs data={routeConfig} />
                </div>
                <div className='mt-4 '>
                    <div className=''>
                        
                    </div>
                    <div className=''>
                        
                    </div>
                </div>
                <Navbar />
                <NetworkUserTableTeamCrewPage />
            </div>

        </OperationWrapper>
    )
}

export default Operation;