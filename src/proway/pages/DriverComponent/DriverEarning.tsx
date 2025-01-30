import React, { useMemo } from "react";
import DriverWrapper from "./DriverWrapper";
import { OrderCardTypes, OrderDetailCard } from "@/proway/components/OrderDetailCard";
import {
    DataGrid,
    DataGridColumnHeader,
    KeenIcon,
    DataGridRowSelectAll,
    DataGridRowSelect,
    Menu,
    MenuToggle,
    MenuIcon,
    MenuItem,
    MenuLink,
    MenuSub,
    MenuTitle,
    Container
} from '@/components';
import { Grid } from "@/proway/components/Grid";
import { DriverDomenticTable } from "@/proway/tables/DriverDomenticTable";
import { Column, ColumnDef } from "@tanstack/react-table";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { ButtonByType } from "@/proway/tables/tableBtn";
import { CommonTable } from "@/proway/tables/CommonTable";
import { useLanguage } from "@/i18n";
import { userDataByTitle } from "@/lib/utils";
import DriverData from "../../data/DriversData.json";
import { toAbsoluteUrl } from "@/utils";

const DriverEarningData = userDataByTitle(DriverData, "earning")

interface ITableData {
    shipmentID?: string;
    orderDate?: string;
    driver?: string;
    email?: string;
    phoneNumber?: string;
    walletBalance?: string;
    totalOrders?: string;
    balanceBefore?: string;
    noOfItems?: string;
    typeOfVehicle?: string;
    otp?: string;
    fromAddress: string | undefined;
    toAddress: string | undefined;
    id: any;
    orderId?: string;
    operationID?: string;
    mappedOutId?: string;
    collectionRequired?: string;
    collectionID?: string;
    amount?: string;
    balance?: string;
    from?: string;
    to?: string;
    status?: string;
    transactionID?: string;
}

interface IColumnFilterProps<TData, TValue> {
    column: Column<TData, TValue>;
}

const DriverEarning = () => {
    const { isRTL } = useLanguage();

    const ColumnInputFilter = <TData, TValue>({ column }: IColumnFilterProps<TData, TValue>) => {
        return (
            <Input
                placeholder="Filter..."
                value={(column.getFilterValue() as string) ?? ''}
                onChange={(event) => column.setFilterValue(event.target.value)}
                className="h-9 w-full max-w-40"
            />
        );
    };

    const handleActionWithType = (type: string, data: any) => {
        console.log(type, data, "=====>")
    }

    const columns = useMemo<ColumnDef<ITableData>[]>(
        () => [
            {
                accessorFn: (row: ITableData) => row,
                id: 'orderId',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="Order ID" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.orderId;
                },
                meta: {
                    className: 'min-w-[100px] text-center',
                    cellClassName: 'font-normal text-center',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'transactionID',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="Transaction ID" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return row.original.transactionID
                },
                meta: {
                    className: 'min-w-[100px] text-center',
                    cellClassName: 'font-normal whitespace-nowrap text-center',
                }
            },
            {
                accessorFn: (row) => row.amount,
                id: 'amount',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="Amount" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.amount;
                },
                meta: {
                    headerClassName: 'min-w-[80px] text-center',
                    cellClassName: 'font-normal text-center',
                }
            },
            {
                accessorFn: (row) => row.status,
                id: 'balanceBefore',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="Balance Before" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.balanceBefore;
                },
                meta: {
                    headerClassName: 'min-w-[80px] text-center',
                    cellClassName: 'font-normal text-center',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'balance',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="Balance" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return row.original.balance
                },
                meta: {
                    className: 'min-w-[100px] text-center',
                    cellClassName: 'font-normal whitespace-nowrap text-center',
                }
            },
            {
                id: 'status',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="Status" column={column} />,
                enableSorting: false,
                cell: (info) => {
                    return (ButtonByType(info.row.original.status));
                },
                meta: {
                    headerClassName: 'w-[60px] text-center',
                    cellClassName: 'text-center'
                }
            }
        ],
        []
    );

    return (
        <DriverWrapper>
            <CommonTable
                className="driver-pages-div"
                gotoDetailRoutePrefix="/drivers"
                columnsList={columns}
                pageSize={5}
                dataList={DriverEarningData}
            />
        </DriverWrapper>
    )
}

export default DriverEarning;