import React, { useMemo } from "react";
import { BreadcrumbTypes } from "@/components";
import Setting from "./Setting";
import { CommonTable } from "@/proway/tables/CommonTable";
import { userDataByTitle } from "@/lib/utils";
import SettingUserData from "../../data/settingData.json";
import {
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
import { Column, ColumnDef } from "@tanstack/react-table";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { ButtonByType } from "@/proway/tables/tableBtn";
import { useLanguage } from "@/i18n";
import { toAbsoluteUrl } from "@/utils";

const routeConfig: BreadcrumbTypes = [
    {
        title: 'Settings',
        path: '/settings/users',
        active: true,
    },
    {
        title: 'Users',
        path: '/settings/users',
        active: true
    },
]

const UserData = userDataByTitle(SettingUserData, "users")

interface ITableData {
    shipmentID?: string;
    orderDate?: string;
    driver?: string;
    email?: string;
    phoneNumber?: string;
    walletBalance?: string;
    totalOrders?: string;
    weight?: string;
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
    dimensions?: string;
    courierZone?: string;
    from?: string;
    to?: string;
    status?: string;
}

interface IColumnFilterProps<TData, TValue> {
    column: Column<TData, TValue>;
}


const SettingUser = () => {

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
                accessorKey: 'id',
                header: () => <DataGridRowSelectAll />,
                cell: ({ row }) => <DataGridRowSelect row={row} />,
                enableSorting: false,
                enableHiding: false,
                meta: {
                    headerClassName: 'w-0'
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'Action',
                header: ({ column }) => <div className="">{"Action"}</div>,
                enableSorting: false,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (
                        <div className="flex items-center gap-0">
                            <Link to={`/settings/user/${row.original.id}`} className="h-[23px] w-[79px] rounded btn btn-sm btn-outline btn-primary  no-hover" >
                                <img src={"/media/app/blue-pencil.svg"} className="h-[14px] w-auto inline-block mr-1" alt='view-details' />
                                Edit
                            </Link>
                            <button className="h-[23px] w-auto rounded btn btn-sm btn-outline btn-danger ml-2  no-hover ps-1">
                                <img src={"/media/app/red-delete-icon.svg"} className="h-[14px] w-auto inline-block mr-1" alt='view-details' />
                                Delete
                            </button>
                        </div>
                    );
                },
                meta: {
                    className: 'min-w-[200px]',
                    cellClassName: 'font-normal',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'shipmentID',
                header: ({ column }) => <DataGridColumnHeader title="Shipment ID" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.shipmentID;
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'font-normal',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'orderDate',
                header: ({ column }) => <DataGridColumnHeader title="Date" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return row.original.orderDate
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'font-normal whitespace-nowrap',
                }
            },

            {
                accessorFn: (row) => row.from,
                id: 'from',
                header: ({ column }) => <DataGridColumnHeader title="Origin" column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (
                        <div className="flex items-center gap-0">
                            <div className="flex flex-col gap-0.5">
                                {/* <Link to="" */}
                                <a href={row.original.fromAddress} target='_blank' className="text-sm font-medium hover:text-primary-active mb-px whitespace-nowrap">
                                    <span className='min-w-12 inline-block'>{row.original.from}</span>
                                    <img src={toAbsoluteUrl('/media/app/link-icon.svg')} className='w-auto h-17 inline-block mx-2' alt="link-icon" />
                                </a>
                            </div>
                        </div>
                    );
                },
                meta: {
                    headerClassName: 'min-w-[80px]',
                    cellClassName: 'font-normal',
                }
            },
            {
                id: 'to',
                header: ({ column }) => <DataGridColumnHeader title="Destination" column={column} />,
                enableSorting: false,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (

                        <div className="flex items-center gap-0">
                            <div className="flex flex-col gap-0.5 whitespace-nowrap">
                                {/* <Link></Link> */}
                                <a href={row.original.toAddress} target='_blank' className="text-sm font-medium hover:text-primary-active mb-px">
                                    <span className='min-w-12 inline-block'>{row.original.to}</span>
                                    <img src={toAbsoluteUrl('/media/app/link-icon.svg')} className='w-auto h-17 inline-block mx-2' alt="link-icon" />
                                </a>
                            </div>
                        </div>
                    );
                },
                meta: {
                    headerClassName: 'w-[90px]',
                    cellClassName: 'font-normal',
                }
            },
            {
                accessorFn: (row) => row.status,
                id: 'weight',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="Total Weight" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.weight;
                },
                meta: {
                    headerClassName: 'min-w-[80px]',
                    cellClassName: 'font-normal text-center',
                }
            },
            {
                accessorFn: (row) => row.noOfItems,
                id: 'noOfItems',
                header: "No. of Items",
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.noOfItems;
                },
                meta: {
                    headerClassName: 'min-w-[80px] whitespace-nowrap',
                    cellClassName: 'font-normal text-center',
                }
            },
            {
                accessorFn: (row) => row.typeOfVehicle,
                id: 'typeOfVehicle',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="Type Of Vehicle" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.typeOfVehicle;
                },
                meta: {
                    headerClassName: 'min-w-[80px]',
                    cellClassName: 'font-normal text-center',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'driver',
                header: ({ column }) => <DataGridColumnHeader title="Driver" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return row.original.driver
                },
                meta: {
                    className: 'min-w-[100px]',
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
                    headerClassName: 'w-[60px]',
                    cellClassName: 'text-center'
                }
            }
        ],
        []
    );

    return (
        <Setting
            pageTitle={"Users"}
            totalCount={UserData.length}
            breadcrumbRoutes={routeConfig}
            navRoutes={[]}
        >
            <Container>
                <CommonTable gotoDetailRoutePrefix="/setting" columnsList={columns} dataList={UserData} />
            </Container>
        </Setting>
    )
}

export default SettingUser;