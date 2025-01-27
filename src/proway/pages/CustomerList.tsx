import React from "react";
import { OperationTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationTable";
import { Container } from "@/components/container";
import { BreadcrumbTypes } from "@/components";
import Shipments from "./Shipments";
import { ShipmentTable } from "../tables/ShipmentTable";
import ShipmentsUserData from "../data/ShipmentsData.json";
import { userDataByTitle } from "@/lib/utils";
import Customers from "./Customers";
import { CustomersTable } from '../tables/CustomersTable';
import CustomersData from '../data/CustomersData.json';

const CustomerDataList:any = CustomersData.customerList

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

const CustomerList = () => {
    
    return (
        <Customers 
            pageTitle={"Customer List"} 
            totalCount={100} 
            breadcrumbRoutes={routeConfig} 
            navRoutes={[]}
        >
            <Container>
                <CustomersTable gotoDetailRoutePrefix="/customers/customer-list" dataList={CustomerDataList} />
            </Container>
        </Customers>
    )
}

export default CustomerList;