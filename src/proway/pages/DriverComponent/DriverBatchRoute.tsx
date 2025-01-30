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

const DriverBatchData = userDataByTitle(DriverData, "batch-route")

interface ITableData {
    EstimatedDistance: string;
    ETA: string;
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

const DriverBatchRoute = () => {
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
                            <Link to={`/drivers/${row.original.id}/customer-details`} className="h-[23px] w-[79px] rounded btn btn-sm btn-outline btn-primary  no-hover" >
                                <img src={"/media/app/opration-icon/blue-eye.svg"} className="h-[14px] w-auto inline-block mr-1" alt='view-details' />
                                View
                            </Link>
                            <button className="btn-clear h-[23px] w-[23px] rounded btn btn-sm btn-outline">
                                <Menu>
                                    <MenuItem
                                        toggle="dropdown"
                                        trigger="click"
                                        dropdownProps={{
                                            placement: isRTL() ? 'bottom-start' : 'bottom-end',
                                            modifiers: [
                                                {
                                                    name: 'offset',
                                                    options: {
                                                        offset: isRTL() ? [0, -10] : [0, 10] // [skid, distance]
                                                    }
                                                }
                                            ]
                                        }}
                                    >
                                        <MenuToggle className="yellow-btn-tab h-[23px] w-[23px] btn-icon btn-primary rounded btn-light">
                                            <KeenIcon icon="dots-vertical" />
                                        </MenuToggle>
                                        <MenuSub className="menu-default" rootClassName="w-full max-w-[165px]">
                                            <MenuItem onClick={() => handleActionWithType("Accept", row.original)}>
                                                <MenuLink className='px-0' >
                                                    <MenuIcon>
                                                        <img
                                                            src={"/media/app/shipment-icon/recept-icon.svg"}
                                                            className='h-[18px] w-auto inline-block mr-2'
                                                            alt="recept-icon"
                                                        />
                                                    </MenuIcon>
                                                    <MenuTitle>Receipt</MenuTitle>
                                                </MenuLink>
                                            </MenuItem>
                                            <MenuItem onClick={() => handleActionWithType("Accept", row.original)}>
                                                <MenuLink className='px-0' >
                                                    <MenuIcon>
                                                        <img
                                                            src={"/media/app/shipment-icon/create-label.svg"}
                                                            className='h-[18px] w-auto inline-block mr-2'
                                                            alt="create-label"
                                                        />
                                                    </MenuIcon>
                                                    <MenuTitle>Create Label</MenuTitle>
                                                </MenuLink>
                                            </MenuItem>
                                            <MenuItem onClick={() => handleActionWithType("Hold", row.original)}>
                                                <MenuLink className='px-0'>
                                                    <MenuIcon>
                                                        <img
                                                            src={"/media/app/opration-icon/pause-action.svg"}
                                                            className='h-[18] w-auto inline-block mr-2'
                                                            alt="check-mark"
                                                        />
                                                    </MenuIcon>
                                                    <MenuTitle className='whitespace-nowrap'>Put On Hold</MenuTitle>
                                                </MenuLink>
                                            </MenuItem>
                                            <MenuItem onClick={() => handleActionWithType("Cancel", row.original)}>
                                                <MenuLink className='px-0'>
                                                    <MenuIcon>
                                                        <img
                                                            src={"/media/app/opration-icon/close-action.svg"}
                                                            className='h-[18] w-auto inline-block mr-2'
                                                            alt="check-mark"
                                                        />
                                                    </MenuIcon>
                                                    <MenuTitle>Cancel</MenuTitle>
                                                </MenuLink>
                                            </MenuItem>
                                        </MenuSub>
                                    </MenuItem>
                                </Menu>
                            </button>
                        </div>
                    );
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'font-normal',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'shipmentID',
                header: ({ column }) => <DataGridColumnHeader title="Route ID" filter={<ColumnInputFilter column={column} />} column={column} />,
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
                accessorFn: (row) => row.noOfItems,
                id: 'noOfItems',
                header: "No. of Stops",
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
                accessorFn: (row: ITableData) => row,
                id: 'EstimatedDistance',
                header: ({ column }) => <DataGridColumnHeader title="Total Distance" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return row.original.EstimatedDistance
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'font-normal whitespace-nowrap text-center',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'ETA',
                header: ({ column }) => <DataGridColumnHeader title="Estimated Time" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return row.original.ETA
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'font-normal whitespace-nowrap text-center',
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
                accessorFn: (row: ITableData) => row,
                id: 'driver',
                header: ({ column }) => <DataGridColumnHeader title="Driver" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return row.original.driver
                },
                meta: {
                    className: 'min-w-[80px]',
                    cellClassName: 'font-normal whitespace-nowrap text-center',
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
                    // headerClassName: 'min-w-[80px]',
                    className: 'min-w-[80px]',
                    cellClassName: 'font-normal text-center',
                }
            },
            {
                accessorFn: (row) => row.from,
                id: 'from',
                header: ({ column }) => <DataGridColumnHeader title="From" column={column} />,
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
                header: ({ column }) => <DataGridColumnHeader title="To" column={column} />,
                enableSorting: false,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (

                        <div className="flex items-center gap-0">
                            <div className="flex flex-col gap-0.5 whitespace-nowrap">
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
        <DriverWrapper>
            <CommonTable className="driver-pages-div" gotoDetailRoutePrefix="/drivers" columnsList={columns} dataList={DriverBatchData} />
        </DriverWrapper>
    )
}

export default DriverBatchRoute;