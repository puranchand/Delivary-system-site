import React from "react";
import { OperationTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationTable";
import { Container } from "@/components/container";
import { BreadcrumbTypes } from "@/components";
import Shipments from "./Shipments";
import { ShipmentDeliveryTable } from "../tables/ShipmentDeliveryTable";
import ShipmentsUserData from "../data/ShipmentsData.json";
import { userDataByTitle } from "@/lib/utils";

const ShipmentsTableData = userDataByTitle(ShipmentsUserData, "Delivery")


const routeConfig: BreadcrumbTypes = [
    {
        title: 'Shipments',
        path: '/shipments/pre-shipment',
        active: false,
    },
    {
        title: 'Pre Shipment',
        path: '/shipments/delivery',
        active: true
    },
]

const ShipmentsDelivery = () => {
    
    return (
        <Shipments 
            pageTitle={"Pre Shipments"} 
            totalCount={100} 
            breadcrumbRoutes={routeConfig} 
            navRoutes={[]}
        >
            <Container>
                <ShipmentDeliveryTable gotoDetailRoutePrefix="/shipments/delivery" dataList={ShipmentsTableData} />
            </Container>
        </Shipments>
    )
}

export default ShipmentsDelivery;