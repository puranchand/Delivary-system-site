/* eslint-disable prettier/prettier */
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { toAbsoluteUrl } from '@/utils';
import {
    DataGrid, DataGridColumnHeader, KeenIcon, useDataGrid, DataGridRowSelectAll, DataGridRowSelect, Menu, MenuToggle,
    MenuArrow,
    MenuIcon,
    MenuItem,
    MenuLink,
    MenuSeparator,
    MenuSub,
    MenuTitle
} from '@/components';
import { ColumnDef, Column, RowSelectionState } from '@tanstack/react-table';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import UsersData from '@/proway/data/UserPlanFlashData.json';
import { useLanguage } from '@/i18n';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getLocalStorage, listWithUniqueId, setLocalStorage } from '@/lib/utils';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { handleOrderUserList } from '@/redux/usersSlice';
import { Navbar } from '@/proway/components/OperationNav';
import { Separator } from '@/components/ui/separator';

interface ITableData {
    fromAddress: string | undefined;
    toAddress: string | undefined;
    id: any;
    planId?: string;
    operationID?: string;
    orderDate?: string;
    EstimatedDistance?: string;
    typeOfVehicle?:string;
    ETA?: string;
    noOfItems?: string;
    weight?: string;
    courierZone?: string;
    startPoint?: string;
    endPoint?: string;
    status?: string;
}

interface IColumnFilterProps<TData, TValue> {
    column: Column<TData, TValue>;
}

const PlanFlashTable = (props: any) => {
    const {gotoDetailRoutePrefix} = props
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
        toast(`Info`, {
            description: "Order " + type,
            action: {
                label: 'close',
                onClick: () => console.log('close')
            },
            position: 'top-center',
            duration: 1000
        });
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
                header: ({ column }) => <DataGridColumnHeader title="Action" column={column} />,
                enableSorting: false,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (
                        <div className="flex items-center gap-0">
                            <Link to={`${gotoDetailRoutePrefix}/order-details/${row.original.id}/Plans-summary`} className="h-[23px] w-[79px] rounded btn btn-sm btn-outline btn-primary  no-hover" >
                                {/* <KeenIcon icon="eye" style={"outline"} /> */}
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
                                        <MenuSub className="menu-default" rootClassName="w-full max-w-[150px]">
                                            <MenuItem onClick={() => handleActionWithType("Accept", row.original)}>
                                                <MenuLink className='px-0' >
                                                    <MenuIcon>
                                                        <img
                                                            src={"/media/app/opration-icon/check-mark-action.svg"}
                                                            className='h-[18] w-auto inline-block mr-2'
                                                            alt="check-mark"
                                                        />
                                                    </MenuIcon>
                                                    <MenuTitle>Accept</MenuTitle>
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
                    cellClassName: 'text-gray-800 font-normal',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'planId',
                header: ({ column }) => <DataGridColumnHeader title="Plan ID" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (
                        <div className="flex items-center gap-0">
                            <div className="flex flex-col gap-0.5">
                                <Link to="#" className="text-sm font-medium text-gray-900 hover:text-primary-active mb-px">
                                    {row.original.planId}
                                </Link>
                            </div>
                        </div>
                    );
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'text-gray-800 font-normal',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'operationID',
                header: ({ column }) => <DataGridColumnHeader title="Operation ID" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.operationID;
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'text-gray-800 font-normal',
                }
            },
            
            {
                accessorFn: (row: ITableData) => row,
                id: 'noOfItems',
                header: ({ column }) => <DataGridColumnHeader title="No. of Items" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return row.original.noOfItems;
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'text-gray-800 font-normal',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'EstimatedDistance',
                header: ({ column }) => <DataGridColumnHeader className='whitespace-break-spaces' title="Estimated Distance" column={column} />,
                enableSorting: false,
                cell: (info) => {
                    return info.row.original.EstimatedDistance;
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'text-gray-800 font-normal',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'ETA',
                header: ({ column }) => <DataGridColumnHeader title="ETA(HH:MM)" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.ETA;
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'text-gray-800 font-normal',
                }
            },
            
            {
                accessorFn: (row) => row.status,
                id: 'Weight',
                header: ({ column }) => <DataGridColumnHeader title="Total Weight" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.weight;
                },
                meta: {
                    headerClassName: 'min-w-[80px]',
                    cellClassName: 'text-gray-800 font-normal',
                }
            },
            {
                accessorFn: (row) => row.typeOfVehicle,
                id: 'typeOfVehicle',
                header: ({ column }) => <DataGridColumnHeader title="Type Of Vehicle" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.typeOfVehicle ? info.row.original.typeOfVehicle : <span>-</span>;
                },
                meta: {
                    headerClassName: 'min-w-[80px]',
                    cellClassName: 'text-gray-800 font-normal',
                }
            },
            {
                accessorFn: (row) => row.courierZone,
                id: 'courierZone',
                header: ({ column }) => <DataGridColumnHeader title="Courier Zone" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.courierZone;
                },
                meta: {
                    headerClassName: 'min-w-[80px]',
                    cellClassName: 'text-gray-800 font-normal',
                }
            },
            {
                accessorFn: (row) => row.endPoint,
                id: 'startPoint',
                header: ({ column }) => <DataGridColumnHeader title="Start Point" column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (
                        <div className="flex items-center gap-0">
                            <div className="flex flex-col gap-0.5">
                                <a href={row.original.fromAddress} target='_blank' className="text-sm font-medium hover:text-primary-active mb-px whitespace-nowrap">
                                    <span className='min-w-12 inline-block'>{row.original.startPoint}</span>
                                    <img src={toAbsoluteUrl('/media/app/link-icon.svg')} className='w-auto h-17 inline-block mx-2' alt="link-icon" />
                                </a>
                            </div>
                        </div>
                    );
                },
                meta: {
                    headerClassName: 'min-w-[80px]',
                    cellClassName: 'text-gray-800 font-normal',
                }
            },
            {
                id: 'endPoint',
                header: ({ column }) => <DataGridColumnHeader title="End Point" column={column} />,
                enableSorting: false,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (

                        <div className="flex items-center gap-0">
                            <div className="flex flex-col gap-0.5 whitespace-nowrap">
                                <a href={row.original.toAddress} target='_blank' className="text-sm font-medium hover:text-primary-active mb-px">
                                    <span className='min-w-12 inline-block'>{row.original.endPoint}</span>
                                    <img src={toAbsoluteUrl('/media/app/link-icon.svg')} className='w-auto h-17 inline-block mx-2' alt="link-icon" />
                                </a>
                            </div>
                        </div>
                    );
                },
                meta: {
                    headerClassName: 'w-[90px]',
                    cellClassName: 'text-gray-800 font-normal',
                }
            },
            {
                id: 'Status',
                header: ({ column }) => <DataGridColumnHeader title="Status" column={column} />,
                enableSorting: false,
                cell: () => {
                    return (
                        <button className="btn btn-xs btn-light border-slate-600 rounded-2xl bg-gray-200 w-[80px] justify-center">
                            Planned
                        </button>
                    );
                },
                meta: {
                    headerClassName: 'w-[60px]',
                    cellClassName: 'text-gray-800 font-normal',
                }
            }
        ],
        []
    );


    const TabledataList:any = props?.dataList?.length ? props.dataList : [];
    const data: ITableData[] = useMemo(() => TabledataList?.length ? listWithUniqueId(TabledataList) :  listWithUniqueId(UsersData), []);

    const dispatch = useDispatch();
    const { orderUserList } = useSelector((state: RootState) => state.users)
    const getUserList:any = getLocalStorage("orderUserList");

    const getUserData = () => {
        if (!getUserList) {
            dispatch(handleOrderUserList(data))
            setLocalStorage("orderUserList", data)
        } else {
            dispatch(handleOrderUserList(getUserList))
        }
    }

    useEffect(() => {
        getUserData()
    }, [])
    const [searchInput, setSearchInput] = useState('');
    const [selectedData, setSelectedData] = useState([]);

    const handleRowSelection = (state: RowSelectionState) => {
        const selectedRowIds: any = Object.keys(state);
        setSelectedData(selectedRowIds)
    };

    const handleSearchTable = (e: any) => {
        e.preventDefault()
        setSearchInput(e.target.value)
        const updatedlist: any = UsersData.filter((val: any) => (val?.operationID?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
            val?.collectionID?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
            val?.orderId?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase())
        ));
        dispatch(handleOrderUserList(updatedlist))
    }

    console.log(orderUserList, "orderUserList===>")
    const Toolbar = () => {

        return (
            <div className={props.toolbarClass}>
            {props?.navRoutes?.length ?
                <>
                    <div className={`commonTable-nav ${props.navClass}`}>
                        <Navbar
                            data={props.navRoutes}
                            classes="bg-[--tw-header-bg] dark:bg-[--tw-header-bg-dark] border-b border-b-0 mb-0 ml-4"
                        />
                    </div>
                    <Separator className={`border bg-current`} />
                </>
                : ""}
            <div className="card-header flex-wrap gap-2 border-b-0 px-5">
                {/* <h3 className="card-title font-medium text-sm">Showing 20 of 68 users</h3> */}

                <div className="flex flex-wrap gap-2 lg:gap-5 justify-between w-full">
                    <div className="flex">
                        <label className="input input-sm">
                            <KeenIcon icon="magnifier" />
                            <input
                                type="text"
                                placeholder="Search"
                                value={searchInput}
                                onChange={(e) => handleSearchTable(e)}
                            />
                        </label>
                    </div>

                    {selectedData && selectedData.length ? <div className="flex flex-wrap gap-2.5">
                        <Select defaultValue="">
                            <SelectTrigger className="w-40" size="sm">
                                <SelectValue placeholder="Select Action" />
                            </SelectTrigger>
                            <SelectContent className="w-40">
                                <SelectItem value="Accept" className='text-left'>
                                    <img
                                        src={"/media/app/opration-icon/check-mark-action.svg"}
                                        className='h-[18] w-auto inline-block mr-2'
                                        alt="check-mark"
                                    />
                                    Accept
                                </SelectItem>
                                <SelectItem value="older">
                                    <img
                                        src={"/media/app/opration-icon/pause-action.svg"}
                                        className='h-[18] w-auto inline-block mr-2'
                                        alt="check-mark"
                                    />
                                    Put On Hold
                                </SelectItem>
                                <SelectItem value="oldest">
                                    <img
                                        src={"/media/app/opration-icon/close-action.svg"}
                                        className='h-[18] w-auto inline-block mr-2'
                                        alt="check-mark"
                                    />
                                    Cancel
                                </SelectItem>
                            </SelectContent>
                        </Select>

                        <button className="btn btn-sm btn-outline btn-primary">
                            {/* <KeenIcon icon="setting-4" /> */}
                            Submit
                        </button>
                    </div> : ""}
                </div>
            </div>
            </div>
        );
    };

    return (
        <div className='oparation-table mb-2'>
            <DataGrid
                columns={columns}
                data={orderUserList}
                rowSelection={true}
                onRowSelectionChange={handleRowSelection}
                pagination={{ size: 10 }}
                sorting={[{ id: 'users', desc: false }]}
                toolbar={Toolbar()}
                layout={{ card: true, cellSpacing: 'xs' }}
            />
        </div>
    );
};

export { PlanFlashTable };
