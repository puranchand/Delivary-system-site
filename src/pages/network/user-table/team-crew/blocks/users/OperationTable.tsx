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
import UsersData from '@/proway/data/UserTableData.json';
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
    orderId?: string;
    operationID?: string;
    orderDate?: string;
    collectionRequired?: string;
    collectionID?: string;
    dimensions?: string;
    weight?: string;
    courierZone?: string;
    from?: string;
    to?: string;
    status?: string;
}

interface IColumnFilterProps<TData, TValue> {
    column: Column<TData, TValue>;
}

const OperationTable = (props: any) => {
    const { gotoDetailRoutePrefix } = props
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
                            <Link to={`${gotoDetailRoutePrefix}/order-details/${row.original.id}/order-summary`} className="h-[23px] w-[79px] rounded btn btn-sm btn-outline btn-primary  no-hover" >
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
                                            <MenuItem onClick={() => handleActionWithType("Put On Hold", row.original)}>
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
                id: 'orderId',
                header: ({ column }) => <DataGridColumnHeader title="Order ID" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return row.original.orderId
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'text-gray-800 font-normal',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'orderDate',
                header: ({ column }) => <DataGridColumnHeader title="Order Date" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return row.original.orderDate
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'text-gray-800 font-normal',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'collectionRequired',
                header: ({ column }) => <DataGridColumnHeader className='whitespace-break-spaces' title="Collection Required" column={column} />,
                enableSorting: false,
                cell: (info) => {
                    return info.row.original.collectionRequired;
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'text-gray-800 font-normal',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'collectionID',
                header: ({ column }) => <DataGridColumnHeader title="Collection ID" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.collectionID;
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'text-gray-800 font-normal',
                }
            },
            {
                accessorFn: (row) => row.dimensions,
                id: 'dimensions',
                header: ({ column }) => <DataGridColumnHeader title="Dimensions" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.dimensions;
                },
                meta: {
                    headerClassName: 'min-w-[80px]',
                    cellClassName: 'text-gray-800 font-normal',
                }
            },
            {
                accessorFn: (row) => row.status,
                id: 'Weight',
                header: ({ column }) => <DataGridColumnHeader title="Weight" column={column} />,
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
                    cellClassName: 'text-gray-800 font-normal',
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
                            Placed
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

    const [searchInput, setSearchInput] = useState('');
    const [selectedData, setSelectedData] = useState([]);
    const [selectToolAction, setSelectToolAction] = useState("");

    const PropsDataList:any = props?.dataList?.length ? props.dataList : [];
    const data: ITableData[] = useMemo(() => PropsDataList?.length ? listWithUniqueId(PropsDataList) :  listWithUniqueId(UsersData), []);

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

    const handleRowSelection = (state: RowSelectionState) => {
        const selectedRowIds: any = Object.keys(state);
        setSelectedData(selectedRowIds)
        // if (selectedRowIds.length > 0) {
        //     toast(`Total ${selectedRowIds.length} are selected.`, {
        //         description: `Selected row IDs: ${selectedRowIds}`,
        //         action: {
        //             label: 'Undo',
        //             onClick: () => {
        //                 setSelectedData([])
        //                 handleRowSelection({})
        //             }
        //         }
        //     });
        // }
    };

    const handleSearchTable = (e: any) => {
        e.preventDefault()
        setSearchInput(e.target.value)
        const updatedlist: any = UsersData.filter((val: any) => (val?.operationID?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
            val?.collectionID?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
            val?.orderId?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase())
        ));
        // setTableList(updatedlist)
        dispatch(handleOrderUserList(updatedlist))
    }

    const handleToolBarChange = (val: string) => {
        setSelectToolAction(val)
        toast(``, {
            description: val,
            action: {
                label: 'close',
                onClick: () => console.log('close')
            },
            position: 'top-center',
            duration: 1000
        });
    }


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
                        <Select defaultValue={selectToolAction} onValueChange={(value => handleToolBarChange(value))}>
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
                                <SelectItem value="Put On Hold">
                                    <img
                                        src={"/media/app/opration-icon/pause-action.svg"}
                                        className='h-[18] w-auto inline-block mr-2'
                                        alt="check-mark"
                                    />
                                    Put On Hold
                                </SelectItem>
                                <SelectItem value="Cancel">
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

export { OperationTable };
