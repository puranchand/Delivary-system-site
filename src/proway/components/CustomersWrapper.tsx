import React from 'react'
// import OperationHeader from './OperationHeader';
// import { NetworkUserTableTeamCrewPage } from '@/pages/network/user-table/team-crew/NetworkUserTableTeamCrewPage';
// import Breadcrumbs from '@mui/material/Breadcrumbs';
// import { NavbarMenu } from '@/layouts/demo5';
// import { Navbar } from './OperationNav';
import { useResponsive } from '@/hooks';
import CustomerHeader from './CustomerHeader';

const CustomersWrapper = (props: any) => {
    const mobileMode = useResponsive('down', 'sm');
    return (
        <div className={`operation-wrapper w-full ${mobileMode ? '': 'mt-36'}`}>
            <CustomerHeader />
            <div className={`w-full z-10 ${mobileMode ? 'mt-6' : ''}`}>
                <div className='w-full h-full'>
                    {props.children}
                </div>
            </div>
        </div>
    )
}

export default CustomersWrapper;