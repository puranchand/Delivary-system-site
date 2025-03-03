import { Container } from "@/components/container";
import { BreadcrumbTypes } from "@/components";
import Customers from "./Customers";
import { CustomersTable } from '../tables/CustomersTable';
import CustomersData from '../data/CustomersData.json';
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

const CustomerDataList:any = CustomersData.customerList

const routeConfig: BreadcrumbTypes = [
    {
        title: 'Customer',
        path: '/customers/customer-list',
        active: true,
    },
    {
        title: 'Customer List',
        path: '/customers/customer-list',
        active: true
    },
]

const CustomerList = () => {
    const { orderUserList } = useSelector((state: RootState) => state.users)
    const listData = orderUserList.length ? orderUserList : CustomerDataList

    return (
        <Customers 
            pageTitle={"Customer List"} 
            totalCount={listData.length}
            breadcrumbRoutes={routeConfig} 
            navRoutes={[]}
        >
            <Container>
                <CustomersTable gotoDetailRoutePrefix="/customers/customer-list" dataList={listData} />
            </Container>
        </Customers>
    )
}

export default CustomerList;