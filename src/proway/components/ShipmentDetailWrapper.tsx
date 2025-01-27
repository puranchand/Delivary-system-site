import React, { useState } from 'react'
import OperationHeader from './OperationHeader';
import { NetworkUserTableTeamCrewPage } from '@/pages/network/user-table/team-crew/NetworkUserTableTeamCrewPage';
import Breadcrumbs from '@mui/material/Breadcrumbs';
// import { NavbarMenu } from '@/layouts/demo5';
import { Navbar } from './OperationNav';
import { useResponsive } from '@/hooks';
import CustomBreadCrumbs from './CustomBreadCrumbs';
import { BreadcrumbTypes, Container, KeenIcon } from '@/components';
import OperationWrapper from './OperationWrapper';
import InnerScrollDiv from './InnerScrollDiv';
import { Grid } from './Grid';
import ShipmentWrapper from './ShipmentWrapper';


interface INavbarMenuItem {
    title: string;
    path: string;
}

interface INavbarMenuItems extends Array<INavbarMenuItem> { }

const parentPath:string = "pre-shipment";
let id = "1";

const routeConfig: BreadcrumbTypes = [
        {
            title: 'Shipments',
            path: `/shipments/pre-shipment`,
            active: false,

        },
        {
            title: 'Order Processing',
            path: `/shipments/${parentPath}/`,
            active: false
        },
        {
            title: 'Order Detail',
            path: `/shipments/${parentPath}/order-details/${id}/order-summary`,
            active: true
        },
    ]

    const dataItems: INavbarMenuItems = [
        {
            title: 'Order Summary',
            path: `/shipments/${parentPath}/order-details/${id}/order-summary`,
        },
        {
            title: 'Order History',
            path: `/shipments/${parentPath}/order-details/${id}/tracking-info`,
        },
        {
            title: 'Logs',
            path: `/shipments/${parentPath}/order-details/${id}/logs`,
        },
    ];


const ShipmentDetailWrapper = (props: any) => {
    const mobileMode = useResponsive('down', 'sm');
    const { pageTitle = "Order Processing", totalCount = 0, breadcrumbRoutes = [...routeConfig], navRoutes, rightSideTab, navXlCol="2", navLgCol="2", navMdCol="1"  } = props;
    const [showFilter, setShowFilter] = useState(false);

    return (
        <ShipmentWrapper>
            <div className='px-3'>
                <Container>
                    <div className='px-0 mb-4'>
                        <CustomBreadCrumbs data={breadcrumbRoutes} />
                    </div>
                    <div className='card card-header gap-2 border-b-0 pt-0 px-5 mb-2 items-start custom-b-shadow'>
                        <Grid className="w-full" gap='2' lgGap='2' xlCol={navXlCol} lgCol={navLgCol} mdCol={navMdCol}>
                            <Navbar data={navRoutes} classes="bg-[--tw-header-bg] dark:bg-[--tw-header-bg-dark] mb-1" />
                            {rightSideTab ? <div className='right-tab-wrapper overflow-x-auto'>{rightSideTab()}</div> : ""}
                        </Grid>
                        <InnerScrollDiv heigth='calc(100vh - 270px)'>
                            {props.children}
                        </InnerScrollDiv>
                    </div>
                </Container>
            </div>
        </ShipmentWrapper>
    )
}

export default ShipmentDetailWrapper;