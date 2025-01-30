import React, { useState } from 'react'
import { INavbarMenuItems } from '@/layouts/demo5';
import { useParams } from 'react-router';
import DriverVehicleWrapper from './DriverVehicleWrapper';

const tables = [
    {
        regNumber: '21 E 3456',
        date: '16-11-2020',
        ammount: '24.00',
        description: 'Engine oil Charged',
        color: 'badge-warning'
    },
    {
        regNumber: '21 E 3456',
        date: '28-11-2020',
        ammount: '29.99',
        description: 'Full Service',
        color: 'badge-success'
    },
    {
        regNumber: '21 G 3557',
        date: '11-12-2020',
        ammount: '6.59',
        description: 'Tyre Changed',
        color: 'badge-danger'
    },
    {
        regNumber: '21 F 3456',
        date: '16-12-2020',
        ammount: '24.00',
        description: 'Engine Oil Changed',
        color: 'badge-success'
    }
];

const DriverVehicleNotes = () => {
    const { id } = useParams();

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

    const renderItem = (table:any, index: number) => {
        return (
            <tr key={index}>
                <td className="text-sm text-gray-800">{table.regNumber}</td>
                <td className="text-sm text-gray-800">{table.description}</td>
                <td className="text-sm text-gray-800 lg:text-end">{table.date}</td>
            </tr>
        );
    };

    return (
        <DriverVehicleWrapper navList={dataItems} className={'mb-4'}>
            <div className="card-table scrollable-x-auto mb-4">
                <table className="table">
                    <thead>
                        <tr>
                            <th className="w-[200px]">Registration No.</th>
                            <th className="min-w-16">Description</th>
                            <th className="min-w-30 text-end">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tables.map((table, index) => {
                            return renderItem(table, index);
                        })}
                    </tbody>
                </table>
            </div>
        </DriverVehicleWrapper>
    )
}

export default DriverVehicleNotes;