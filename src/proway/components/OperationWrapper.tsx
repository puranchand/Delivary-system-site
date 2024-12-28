import React from 'react'
import OperationHeader from './OperationHeader';
import { NetworkUserTableTeamCrewPage } from '@/pages/network/user-table/team-crew/NetworkUserTableTeamCrewPage';
import Breadcrumbs from '@mui/material/Breadcrumbs';
// import { NavbarMenu } from '@/layouts/demo5';
import { Navbar } from './OperationNav';
import { useResponsive } from '@/hooks';

const OperationWrapper = (props: any) => {
    const mobileMode = useResponsive('down', 'lg');
    return (
        <div className={`h-full w-full ${mobileMode ? '': 'mt-32'}`}>
            <OperationHeader />
            <div className='w-full z-10 mt-10'>
                <div className='w-full h-full'>
                    {props.children}
                </div>
            </div>
        </div>
    )
}

export default OperationWrapper;