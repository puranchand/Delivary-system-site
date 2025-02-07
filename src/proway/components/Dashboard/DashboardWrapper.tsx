import React from 'react'
import { useResponsive } from '@/hooks';
import { toAbsoluteUrl } from '@/utils';
import DashboardHeader from './DashboardHeader';

const DashboardWrapper = (props: any) => {
    const mobileMode = useResponsive('down', 'sm');
    return (
        <div className={`operation-wrapper w-full ${mobileMode ? '': 'mt-36'}`}>
            <DashboardHeader />
            <div className='w-full z-10 mt-10'>
                <div className='w-full h-full'>
                    {props.children}
                </div>
            </div>
        </div>
    )
}

export default DashboardWrapper;