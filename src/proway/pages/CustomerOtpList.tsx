import React from "react";
import { Container } from "@/components/container";
import { BreadcrumbTypes } from "@/components";
import Customers from "./Customers";
import CustomersData from '../data/CustomersData.json';
import { CustomersOtpTable } from "../tables/CustomersOtpTable";

const CustomerDataList:any = CustomersData.customerList

const routeConfig: BreadcrumbTypes = [
    {
        title: 'Customer',
        path: '/customers/customer-list',
        active: false,
    },
    {
        title: 'OTP',
        path: '/customers/otp-list',
        active: true
    },
]

const CustomerOtpList = () => {
    
    return (
        <Customers 
            pageTitle={"OTP List"} 
            totalCount={100} 
            breadcrumbRoutes={routeConfig} 
            navRoutes={[]}
        >
            <Container>
                <CustomersOtpTable gotoDetailRoutePrefix="/customers/customer-list" dataList={CustomerDataList} />
            </Container>
        </Customers>
    )
}

export default CustomerOtpList;