import React, { useState } from 'react'
import { useResponsive } from '@/hooks';
import { BreadcrumbTypes, Container, KeenIcon } from '@/components';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { toAbsoluteUrl } from '@/utils';
import CustomBreadCrumbs from '@/proway/components/CustomBreadCrumbs';
import InnerScrollDiv from '@/proway/components/InnerScrollDiv';
import { Grid } from '@/proway/components/Grid';
import { IAvatarsItems } from '@/partials/common';
import { ICompanyProfileItem, ICompanyProfileItems } from '@/pages/account/billing/enterprise/blocks/CompanyProfile';
import { Navbar } from '@/proway/components/OperationNav';
import { INavbarMenuItems } from '@/layouts/demo5';
import { useParams } from 'react-router';


interface propsType {
    children: string | JSX.Element | JSX.Element[];
}

const breadcrumbRoutes: BreadcrumbTypes = [
    {
        title: 'Drivers',
        path: '/drivers',
        active: true,
    },
]

const DriverWrapper = (props: propsType) => {
    const mobileMode = useResponsive('down', 'sm');
    const { id } = useParams();

    const dataItems: INavbarMenuItems = [
        {
            title: 'Profile Details',
            path: `/drivers/${id}/profile-details`,
        },
        {
            title: 'Vehicle',
            path: `/drivers/${id}/vehicle`,
        },
        {
            title: 'Reviews',
            path: `/drivers/${id}/reviews`,
        },
        {
            title: 'KYC',
            path: `/drivers/${id}/kyc`,
        },
        
        {
            title: 'Earning',
            path: `/drivers/${id}/earning`,
        },
        {
            title: 'Location',
            path: `/drivers/${id}/location`,
        },
        {
            title: 'Flash Route',
            path: `/drivers/${id}/flash-route`,
        },
        {
            title: 'Batch Route',
            path: `/drivers/${id}/batch-route`,
        },
        {
            title: 'Domestic',
            path: `/drivers/${id}/domestic`,
        }
    ];

    const statistics: ICompanyProfileItems = [
        {
            total: '2500$',
            description: 'Earning',
            icon: '/media/app/driver-earning-icon.svg'
        },
        {
            total: '184',
            description: 'No. Deliveries',
            icon: '/media/app/driver-Deliveries-icon.svg'
        },
        {
            total: '96',
            description: 'No. Pickups',
            icon: '/media/app/driver-pickup-icon.svg'
        },

    ];

    const renderItem = (statistic: ICompanyProfileItem, index: number) => {
        return (
            <div
                key={index}
                className="flex flex-col gap-1.5 px-2.75 py-2.25 border border-dashed border-gray-400 rounded-md max-w-[192px] w-full"
            >
                <div className='flex flex-wrap gap-2 justify-around'>
                    <div className="flex items-center justify-center">
                        <img src={statistic?.icon} className="w-[33px] h-auto" alt="driver-avatar" />
                    </div>
                    <div className='flex flex-col gap-1.5 px-0 py-2.25 justify-center max-w-[100px] w-full text-center'>
                        <span className="text-gray-900 text-sm leading-none font-medium">{statistic.total}</span>
                        <span className="text-gray-700 text-xs">{statistic.description}</span>
                    </div>
                </div>
            </div>
        );
    };

    const renderdriverInfo = () => {
        return (
            <>
                <div className="card">
                    <div className="card-body lg:py-5 px-4">
                        <div className="flex flex-wrap gap-7.5">
                            <div className="flex flex-col gap-3 items-center justify-center size-[140px] rounded-xl ring-1 ring-gray-200 bg-secondary-clarity">
                                <img
                                    src={toAbsoluteUrl('/media/avatars/300-2.png')}
                                    className="size-[140px] rounded-xl"
                                    alt="driver-avatar"
                                />
                            </div>
                            <div className="flex flex-col gap-5 lg:gap-3 grow">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex flex-col gap-1">
                                        <div className="flex items-center gap-2.5">
                                            <h2 className="text-2xl text-gray-900 whitespace-nowrap	">Test User</h2>
                                            <div className='inline-block max-w-[137px] w-full'>
                                                <img src='/media/app/start-rating-icon.svg' className='h-[21px] w-auto active-rating inline-block' />
                                                <img src='/media/app/start-rating-icon.svg' className='h-[21px] w-auto active-rating inline-block' />
                                                <img src='/media/app/start-rating-icon.svg' className='h-[21px] w-auto active-rating inline-block' />
                                                <img src='/media/app/start-rating-icon.svg' className='h-[21px] w-auto active-rating inline-block' />
                                                <img src='/media/app/start-rating-icon.svg' className='h-[21px] w-auto inline-block' />
                                            </div>
                                            <span className=''>{`(4.0)`}</span>
                                        </div>
                                        <div className="flex items-center flex-wrap gap-3 lg:gap-5">
                                            <p className="text-2sm text-gray-700 font-bold">
                                                Driver
                                            </p>
                                            <p className="text-2sm text-gray-700 font-bold">
                                                Sulaymaniah, Iraq
                                            </p>
                                            <p className="text-2sm text-gray-700 font-bold">
                                                Active
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center flex-wrap gap-3 lg:gap-5">
                                    {statistics.map((statistic: any, index: number) => {
                                        return renderItem(statistic, index);
                                    })}
                                </div>

                            </div>
                        </div>
                    </div>
                    <Navbar data={dataItems} classes="bg-[--tw-header-bg] dark:bg-[--tw-header-bg-dark] mb-0 px-4 lg:px-8" />
                    <Separator className='mb-2' />
                    <div>
                        {props.children}
                    </div>
                </div>
            </>
        )
    }

    return (
        <div className={`vehicle-wrapper w-full ${mobileMode ? 'mt-4' : 'mt-2'}`}>
            <div className='w-full z-10'>
                <Container>
                    <CustomBreadCrumbs data={breadcrumbRoutes} />
                    <div className='w-full h-full'>
                        <div className='top-header-div mt-4 mb-2'>
                            <div className="card-header pt-0 flex-wrap gap-2 px-0 border-b-0">
                                <h3 className="card-title font-medium text-2xl leading-4">
                                    {"Driver List"}
                                </h3>
                            </div>
                        </div>
                    </div>
                </Container>
                <Separator className='my-2' />
                <InnerScrollDiv heigth='calc(100vh - 130px)'>
                    <Container>
                        {renderdriverInfo()}
                    </Container>
                </InnerScrollDiv>
            </div>
        </div>
    )
}

export default DriverWrapper;