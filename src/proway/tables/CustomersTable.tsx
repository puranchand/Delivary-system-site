/* eslint-disable prettier/prettier */
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { toAbsoluteUrl } from '@/utils';
import {
    DataGrid,
    DataGridColumnHeader,
    KeenIcon,
    DataGridRowSelectAll,
    DataGridRowSelect,
} from '@/components';
import { ColumnDef, Column, RowSelectionState } from '@tanstack/react-table';
// import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import CustomersData from '../data/CustomersData.json';
import { useLanguage } from '@/i18n';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { userDataByTitle } from '@/lib/utils';
import { ButtonByType } from './tableBtn';
import { Navbar } from '../components/OperationNav';
import { Separator } from '@/components/ui/separator';
import { RootState } from '@/redux/store';
import { useDispatch, useSelector } from 'react-redux';
import { getLocalStorage, listWithUniqueId, removeLocalStorageItem, setLocalStorage } from '@/lib/utils';
import { handleOrderUserList } from '@/redux/usersSlice';

const defaultTableData = CustomersData.customerList


interface ITableData {
    firstName?: string;
    lastName?: string;
    userName?: string;
    email?: string;
    phoneNumber?: string;
    walletBalance?: string;
    totalOrders?: string;
    country?: string;
    governorate?: string;
    city?: string;
    otp?: string;
    fromAddress: string | undefined;
    toAddress: string | undefined;
    id: any;
    orderId?: string;
    operationID?: string;
    mappedOutId?: string;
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

const CustomersTable = (props: any) => {
    const { gotoDetailRoutePrefix } = props;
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
                            <Link to={`${gotoDetailRoutePrefix}/${row.original.id}/customer-details`} className="h-[23px] w-[79px] rounded btn btn-sm btn-outline btn-primary  no-hover" >
                                <img src={"/media/app/opration-icon/blue-eye.svg"} className="h-[14px] w-auto inline-block mr-1" alt='view-details' />
                                View
                            </Link>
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
                id: 'firstName',
                header: ({ column }) => <DataGridColumnHeader title="First Name" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.firstName;
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'font-normal',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'lastName',
                header: ({ column }) => <DataGridColumnHeader title="Last Name" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return row.original.lastName
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'font-normal',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'userName',
                header: ({ column }) => <DataGridColumnHeader title="User Name" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return row.original.userName
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'font-normal',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'email',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="Email" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return row.original.email
                },
                meta: {
                    className: 'min-w-[100px] text-center',
                    cellClassName: 'font-normal text-center',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'phoneNumber',
                header: ({ column }) => <DataGridColumnHeader title="Phone number" column={column} />,
                enableSorting: false,
                cell: ({ row }) => {
                    return row.original.phoneNumber ? row.original.phoneNumber : "N/A";
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'font-normal',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'walletBalance',
                header: ({ column }) => <DataGridColumnHeader title="Wallet Balance" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.walletBalance ? info.row.original.walletBalance : "N/A";
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'font-normal text-center',
                }
            },
            {
                accessorFn: (row) => row.totalOrders,
                id: 'totalOrders',
                header: ({ column }) => <DataGridColumnHeader title="Total Orders" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.totalOrders;
                },
                meta: {
                    headerClassName: 'min-w-[80px]',
                    cellClassName: 'font-normal',
                }
            },
            {
                accessorFn: (row) => row.status,
                id: 'country',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="Country" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.country;
                },
                meta: {
                    headerClassName: 'min-w-[80px]',
                    cellClassName: 'font-normal',
                }
            },
            {
                accessorFn: (row) => row.governorate,
                id: 'governorate',
                header: ({ column }) => <DataGridColumnHeader title="Governorate" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.governorate;
                },
                meta: {
                    headerClassName: 'min-w-[80px]',
                    cellClassName: 'font-normal',
                }
            },
            {
                accessorFn: (row) => row.city,
                id: 'city',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="City" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.city;
                },
                meta: {
                    headerClassName: 'min-w-[80px]',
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
                    headerClassName: 'w-[60px]'
                }
            }
        ],
        []
    );

    const PropsDataList:any = props?.dataList?.length ? props.dataList : [];

    const data: ITableData[] = useMemo(() => PropsDataList?.length ? listWithUniqueId(PropsDataList) :  defaultTableData, []);

    const dispatch = useDispatch();
    const { orderUserList } = useSelector((state: RootState) => state.users)
    const getUserList:any = getLocalStorage("orderUserList");

    const getUserData = () => {
        if (!getUserList && !getUserList?.length) {
            dispatch(handleOrderUserList(data))
            setLocalStorage("orderUserList", data)
        } else {
            dispatch(handleOrderUserList(getUserList))
            setLocalStorage("orderUserList", getUserList)
        }
    }

    useEffect(() => {
        dispatch(handleOrderUserList([]))
        removeLocalStorageItem("orderUserList")
        setTimeout(() => {
            getUserData()
        }, 1000)
        
    }, [])
    
    const [searchInput, setSearchInput] = useState('');
    const [selectedData, setSelectedData] = useState([]);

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
        const updatedlist: any = defaultTableData.filter((val: any) => (val?.operationID?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
            val?.collectionID?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
            val?.orderId?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase())
        ));
        dispatch(handleOrderUserList(updatedlist))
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
                <div className="card-header flex-wrap gap-2 border-b-0 px-3">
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
                                    <SelectItem value="Accept" className='text-left px-2'>
                                        <img
                                            src={"/media/app/shipment-icon/create-label.svg"}
                                            className='h-[18px] w-auto inline-block mr-2'
                                            alt="created-mark"
                                        />
                                        Label Created
                                    </SelectItem>
                                    <SelectItem value="oldest" className='text-left px-2'>
                                        <img
                                            src={"/media/app/opration-icon/close-action.svg"}
                                            className='h-[18px] w-auto inline-block mr-2'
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
            {orderUserList?.length ?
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
            : ""}
        </div>
    );
};

export { CustomersTable };
