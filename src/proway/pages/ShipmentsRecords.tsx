import React from "react";
import { OperationTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationTable";
import { Container } from "@/components/container";
import { BreadcrumbTypes } from "@/components";
import Shipments from "./Shipments";
import { ShipmentRecordTable } from "../tables/ShipmentRecordTable";
import ShipmentsUserData from "../data/ShipmentsData.json";
import { userDataByTitle } from "@/lib/utils";

const ShipmentsTableData = userDataByTitle(ShipmentsUserData, "Records")


const routeConfig: BreadcrumbTypes = [
    {
        title: 'Shipments',
        path: '/shipments/pre-shipment',
        active: false,
    },
    {
        title: 'Pre Shipment',
        path: '/shipments/records',
        active: true
    },
]

const ShipmentsRecords = () => {
    
    return (
        <Shipments 
            pageTitle={"Pre Shipments"}
            totalCount={100}
            breadcrumbRoutes={routeConfig}
            navRoutes={[]}
        >
            <Container>
                <ShipmentRecordTable gotoDetailRoutePrefix="/shipments/records" dataList={ShipmentsTableData} />
            </Container>
        </Shipments>
    )
}

export default ShipmentsRecords;