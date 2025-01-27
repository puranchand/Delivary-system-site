import React from "react";
import { OperationTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationTable";
import { Container } from "@/components/container";
import { BreadcrumbTypes } from "@/components";
import Shipments from "./Shipments";
import { ShipmentTable } from "../tables/ShipmentTable";
import ShipmentsUserData from "../data/ShipmentsData.json";
import { userDataByTitle } from "@/lib/utils";

const ShipmentsTableData = userDataByTitle(ShipmentsUserData, "Pre Shipment")


const routeConfig: BreadcrumbTypes = [
    {
        title: 'Shipments',
        path: '/shipments/pre-shipment',
        active: false,
    },
    {
        title: 'Pre Shipment',
        path: '/shipments/pre-shipment',
        active: true
    },
]

const ShipmentsPreShipment = () => {
    
    return (
        <Shipments 
            pageTitle={"Pre Shipments"} 
            totalCount={100} 
            breadcrumbRoutes={routeConfig} 
            navRoutes={[]}
        >
            <Container>
                <ShipmentTable gotoDetailRoutePrefix="/shipments/pre-shipment" dataList={ShipmentsTableData} />
            </Container>
        </Shipments>
    )
}

export default ShipmentsPreShipment;