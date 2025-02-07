import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

import { KeenIcon } from '@/components';
import GridRow, { GridCol } from '../Grid/MuiGrid';

interface IProfileRow {
    icon: string;
    text: string;
    info: boolean;
}
interface IProfileRows extends Array<IProfileRow> { }

interface IProfileProduct {
    label: string;
}
interface IProfileProducts extends Array<IProfileProduct> { }

const LocationDetails = () => {

    const rows: IProfileRows = [
        {
            icon: 'dribbble',
            text: '01-893-65',
            info: true
        },
        {
            icon: 'facebook',
            text: '12-575-620',
            info: true
        },
        {
            icon: 'youtube',
            text: '11-396-544',
            info: true
        },
        {
            icon: 'whatsapp',
            text: ' 01-256-88',
            info: false
        },

    ];

    const renderRows = (row: IProfileRow, index: number) => {
        return (
            <div key={index} className="flex items-center gap-2.5 mb-4">
                <span className="text-sm text-gray-900">{row.text}</span>
            </div>
        );
    };

    const customIcon = L.divIcon({
        html: `<i class="ki-solid ki-geolocation text-3xl text-success"></i>`,
        className: 'leaflet-marker',
        bgPos: [10, 10],
        iconAnchor: [20, 37],
        popupAnchor: [0, -37]
    });

    return (
        <div className="card">
            <div className="card-header">
                <h3 className="card-title">Real-Time Order Tracking</h3>
            </div>
            <div className="card-body">


                {/* <div className="flex  items-center gap-5 mb-2"> */}
                    <GridRow className="mb-4">
                        <GridCol xl={2} lg={2} md={4} sm={12}>
                            {/* <div className="flex gap-2.5"> */}
                                <h3 className="text-base font-semibold text-gray-900 leading-none mb-5">Mapped Out ID</h3>
                                {rows.map((row, index) => {
                                    return renderRows(row, index);
                                })}
                            {/* </div> */}

                        </GridCol>
                        <GridCol xl={10} lg={10} md={8} sm={12}>
                            <MapContainer
                                center={[40.725, -73.985]}
                                zoom={30}
                                className="rounded-xl w-full min-h-[340px]"
                            >
                                <TileLayer
                                    attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> contributors'
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                />
                                <Marker position={[40.724716, -73.984789]} icon={customIcon}>
                                    <Popup>430 E 6th St, New York, 10009.</Popup>
                                </Marker>
                                <Marker position={[41.724716, -63.984789]} icon={customIcon}>
                                    <Popup>430 E 6th St, New York, 10009.</Popup>
                                </Marker>
                                <Marker position={[42.724716, -53.984789]} icon={customIcon}>
                                    <Popup>430 E 6th St, New York, 10009.</Popup>
                                </Marker>
                            </MapContainer>
                        </GridCol>
                    </GridRow>
                {/* </div> */}
            </div>
        </div>
    );
};

export {
    LocationDetails,
    type IProfileRow,
    type IProfileRows,
    type IProfileProduct,
    type IProfileProducts
};
