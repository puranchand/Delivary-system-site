import { BreadcrumbTypes } from "@/components";
import Operation from "../Operation";
import { NetworkUserTableTeamCrewPage } from "@/pages/network";


interface INavbarMenuItem {
    title: string;
    path: string;
}

interface INavbarMenuItems extends Array<INavbarMenuItem> { }

const routeConfig: BreadcrumbTypes = [
    {
        title: 'Operation',
        path: 'operation/order-processing/flash-route',
        active: false,

    },
    {
        title: 'Plans',
        path: '/operation/plans/flash-route',
        active: true
    },
]

const dataItems: INavbarMenuItems = [
    {
        title: 'Flash Route',
        path: '/operation/plans/flash-route',
    },
    {
        title: 'Batch Route',
        path: '/operation/plans/batch-route',
    },
    {
        title: 'Domestic',
        path: '/operation/plans/domestic',
    },
    {
        title: 'International',
        path: '/operation/plans/international',
    },
];

const PlansInternational = () => {
    return (
        <Operation
            pageTitle={"Plans"}
            totalCount={25}
            breadcrumbRoutes={routeConfig}
            navRoutes={dataItems}
        >
            <NetworkUserTableTeamCrewPage />
        </Operation>
    )
}

export default PlansInternational;