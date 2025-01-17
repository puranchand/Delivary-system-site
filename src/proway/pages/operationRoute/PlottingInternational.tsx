import { BreadcrumbTypes } from "@/components";
import Operation from "../Operation";
import { NetworkUserTableTeamCrewPage } from "@/pages/network";
import { OperationTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationTable";


interface INavbarMenuItem {
    title: string;
    path: string;
}

interface INavbarMenuItems extends Array<INavbarMenuItem> { }

const routeConfig: BreadcrumbTypes = [
    {
        title: 'Operation',
        path: '/operation/order-processing/flash-route',
        active: true,

    },
    {
        title: 'Plotting',
        path: '/operation/plotting/flash-route',
        active: true
    },
]

const dataItems: INavbarMenuItems = [
    {
        title: 'Flash Route',
        path: '/operation/plotting/flash-route',
    },
    {
        title: 'Batch Route',
        path: '/operation/plotting/batch-route',
    },
    {
        title: 'Domestic',
        path: '/operation/plotting/domestic',
    },
    {
        title: 'International',
        path: '/operation/plotting/international',
    },
];

const PlottingInternational = () => {
    return (
        <Operation
            pageTitle={"Plotting Page"}
            totalCount={25}
            breadcrumbRoutes={routeConfig}
            navRoutes={dataItems}
        >
            <OperationTable gotoDetailRoutePrefix="/operation/order-processing/flash-route" />
        </Operation>
    )
}

export default PlottingInternational;