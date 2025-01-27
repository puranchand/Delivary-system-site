import React from "react";
import { OperationTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationTable";
import { Container } from "@/components/container";
import { BreadcrumbTypes } from "@/components";
import Shipments from "./Shipments";
import { ShipmentInTransitTable } from "../tables/ShipmentInTransitTable";
import ShipmentsUserData from "../data/ShipmentsData.json";
import { userDataByTitle } from "@/lib/utils";

const ShipmentsTableData = userDataByTitle(ShipmentsUserData, "In-Transit")


const routeConfig: BreadcrumbTypes = [
    {
        title: 'Shipments',
        path: '/shipments/pre-shipment',
        active: false,
    },
    {
        title: 'Pre Shipment',
        path: '/shipments/in-transit',
        active: true
    },
]

const ShipmentsInTransit = () => {
    
    return (
        <Shipments 
            pageTitle={"Pre Shipments"} 
            totalCount={100} 
            breadcrumbRoutes={routeConfig} 
            navRoutes={[]}
        >
            <Container>
                <ShipmentInTransitTable gotoDetailRoutePrefix="/shipments/in-transit" dataList={ShipmentsTableData} />
            </Container>
        </Shipments>
    )
}

export default ShipmentsInTransit;