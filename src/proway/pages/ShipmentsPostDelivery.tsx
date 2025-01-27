import React from "react";
import { OperationTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationTable";
import { Container } from "@/components/container";
import { BreadcrumbTypes } from "@/components";
import Shipments from "./Shipments";
import { ShipmentPostDeliveryTable } from "../tables/ShipmentPostDeliveryTable";
import ShipmentsUserData from "../data/ShipmentsData.json";
import { userDataByTitle } from "@/lib/utils";

const ShipmentsTableData = userDataByTitle(ShipmentsUserData, "Post Delivery")


const routeConfig: BreadcrumbTypes = [
    {
        title: 'Shipments',
        path: '/shipments/pre-shipment',
        active: false,
    },
    {
        title: 'Pre Shipment',
        path: '/shipments/post-delivery',
        active: true
    },
]

const ShipmentsPostDelivery = () => {
    
    return (
        <Shipments 
            pageTitle={"Pre Shipments"} 
            totalCount={100} 
            breadcrumbRoutes={routeConfig} 
            navRoutes={[]}
        >
            <Container>
                <ShipmentPostDeliveryTable gotoDetailRoutePrefix="/shipments/post-delivery" dataList={ShipmentsTableData} />
            </Container>
        </Shipments>
    )
}

export default ShipmentsPostDelivery;