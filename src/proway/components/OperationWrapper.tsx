import React from 'react'
import OperationHeader from './OperationHeader';
import { NetworkUserTableTeamCrewPage } from '@/pages/network/user-table/team-crew/NetworkUserTableTeamCrewPage';
import Breadcrumbs from '@mui/material/Breadcrumbs';
// import { NavbarMenu } from '@/layouts/demo5';
import { Navbar } from './OperationNav';
import { useResponsive } from '@/hooks';

const OperationWrapper = (props: any) => {
    const mobileMode = useResponsive('down', 'sm');
    return (
        <div className={`operation-wrapper w-full overflow-hidden ${mobileMode ? '': 'mt-36'}`}>
            <OperationHeader />
            <div className={`w-full z-10 mt-10 ${props.contentClass}`}>
                <div className='w-full h-full'>
                    {props.children}
                </div>
            </div>
        </div>
    )
}

export default OperationWrapper;