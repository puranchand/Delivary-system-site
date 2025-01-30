import React, { useState } from 'react'
import { INavbarMenuItems } from '@/layouts/demo5';
import { useParams } from 'react-router';
import DriverVehicleWrapper from './DriverVehicleWrapper';
import { Container } from '@/components';
import { Grid } from '@/proway/components/Grid';
import { OrderDetailCard } from '@/proway/components/OrderDetailCard';
import { toAbsoluteUrl } from '@/utils';
import DriverData from "@/proway/data/DriversData.json";
import { userDataByTitle } from '@/lib/utils';

const DriverVehicleInfo = () => {
    const { id } = useParams();
    const DriverJsonData = userDataByTitle(DriverData, "vehicle-info")

    const VehicleInfoList = DriverJsonData.map((vehicle: any) => {
        return {
            ...vehicle,
            data: vehicle.data.map((val: any) => {
                if (val.label === "Registration Photo") {
                    val.value = <span className='primary-text underline'>{val.value}</span>
                }

                return { ...val }
            })
        }
    })

    const dataItems: INavbarMenuItems = [
        {
            title: 'Vehicle Info',
            path: `/drivers/${id}/vehicle/info`,
        },
        {
            title: 'Vehicle Notes',
            path: `/drivers/${id}/vehicle/notes`,
        }
    ];

    const renderVehicleInfo = (data: any) => {
        return (
            <div className='max-w-600 w-100'>
                <OrderDetailCard
                    className="border-0 custom-b-shadow h-auto mb-2"
                    withIcon={true}
                    iconClass="max-w-[95px] w-auto"
                    iconSrc={toAbsoluteUrl(data.image)}
                    detailList={data.data}
                />
            </div>
        )
    }

    return (
        <DriverVehicleWrapper navList={dataItems} className={'mb-4'}>
            <Container className='mt-8 mb-2'>
                <Grid gap='5' lgGap='5' col='1' smCol='1' mdCol='1' lgCol='2' xlCol='2'>
                    {VehicleInfoList.map((vehicle: any) => {
                        return (
                            renderVehicleInfo(vehicle)
                        )
                    })}
                </Grid>
            </Container>
        </DriverVehicleWrapper>
    )
}

export default DriverVehicleInfo;