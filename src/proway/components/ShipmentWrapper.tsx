import React from 'react'
// import OperationHeader from './OperationHeader';
// import { NetworkUserTableTeamCrewPage } from '@/pages/network/user-table/team-crew/NetworkUserTableTeamCrewPage';
// import Breadcrumbs from '@mui/material/Breadcrumbs';
// import { NavbarMenu } from '@/layouts/demo5';
// import { Navbar } from './OperationNav';
import { useResponsive } from '@/hooks';
import ShipmentHeader from './ShipmentHeader';

const ShipmentWrapper = (props: any) => {
    const mobileMode = useResponsive('down', 'sm');
    return (
        <div className={`operation-wrapper w-full ${mobileMode ? '': 'mt-36'}`}>
            <ShipmentHeader />
            <div className='w-full z-10 mt-10'>
                <div className='w-full h-full'>
                    {props.children}
                </div>
            </div>
        </div>
    )
}

export default ShipmentWrapper;