/* eslint-disable prettier/prettier */
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { toAbsoluteUrl } from '@/utils';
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
    Drawer
} from '@/components';
import { ColumnDef, Column, RowSelectionState } from '@tanstack/react-table';
// import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/i18n';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { userDataByTitle } from '@/lib/utils';
import { ButtonByType } from './tableBtn';
import CustomersData from '../data/CustomersData.json';
import { OrderCardTypes, OrderDetailCard } from '../components/OrderDetailCard';
import InnerScrollDiv from '../components/InnerScrollDiv';
import { Navbar } from '../components/OperationNav';
import { Separator } from '@/components/ui/separator';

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

const CustomersOtpTable = (props: any) => {
    const { gotoDetailRoutePrefix } = props;
    const { isRTL } = useLanguage();
    const [open, setOpen] = useState(false);
    const [selectUser, setSelectUser] = useState<any>({});

    const OtpType: OrderCardTypes = [
        { label: 'Mapped Out ID', value: selectUser?.mappedOutId },
        { label: 'Order ID', value: selectUser?.orderId },
        { label: 'Name', value: selectUser?.userName },
        { label: 'Phone Number', value: selectUser?.phoneNumber },
        { label: 'OTP', value: <span className="text-blue-600">{selectUser?.otp}</span> }
    ];



    const toggleDrawer = (value: boolean) => {
        setOpen(value)
    }

    const handleViewDetail = (data: any) => {
        console.log(data, "=====>111")
        setSelectUser(data)
        toggleDrawer(true)
    }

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
                id: 'mappedOutId',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="Mapped Out ID" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return row.original.mappedOutId
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'font-normal text-center',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'orderId',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="Order ID" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return row.original.orderId
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'font-normal text-center',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'userName',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="Name" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return row.original.userName
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'font-normal text-center',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'phoneNumber',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="Phone Number" column={column} />,
                enableSorting: false,
                cell: ({ row }) => {
                    return row.original.phoneNumber ? row.original.phoneNumber : "N/A";
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'font-normal text-center',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'otp',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="OTP" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return (
                        <div className="flex items-center gap-0 justify-center">
                            <div className="flex flex-col gap-0 justify-center">
                                <div className="text-sm mb-px whitespace-nowrap justify-center">
                                    <input type='password' disabled value={info.row.original.otp} className='w-[60px] inline-block' />
                                    <img src={toAbsoluteUrl('/media/app/grey-view-icon.svg')} className='w-auto h-[11px] inline-block ml-1 cursor-pointer' alt="link-icon" onClick={() => handleViewDetail(info.row.original)} />
                                </div>
                            </div>
                        </div>
                    )
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'font-normal text-center',
                }
            },
        ],
        []
    );

    const data: ITableData[] = useMemo(() => props?.dataList?.length ? props.dataList : defaultTableData, []);

    const [tableList, setTableList] = useState(data);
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
        setTableList(updatedlist)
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
            <DataGrid
                columns={columns}
                data={tableList}
                rowSelection={true}
                onRowSelectionChange={handleRowSelection}
                pagination={{ size: 10 }}
                sorting={[{ id: 'users', desc: false }]}
                toolbar={Toolbar()}
                layout={{ card: true, cellSpacing: 'xs' }}
            />

            <Drawer anchor={"right"} className="opration-details-drawer" open={open} onClose={() => toggleDrawer(false)}>
                <div className="">
                    <div className="flex-wrap gap-2 px-0 border-b-0">
                        <h3 className="card-title font-medium text-2xl my-2 mx-4">
                            OTP
                        </h3>
                    </div>
                    <InnerScrollDiv heigth='calc(100vh - 240px)'>
                        <OrderDetailCard
                            className="border-0 mx-2 px-2 custom-b-shadow rounded-lg"
                            detailList={OtpType}
                        />
                    </InnerScrollDiv>
                    <div className="flex justify-between gap-2 px-0 border-b-0 mt-2 px-2 w-full bottom-5 absolute">
                        <button className="btn btn-sm btn-outline btn-secondary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(false)}>Cancel</button>
                        <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(false)}>{"Resend"}</button>
                    </div>
                </div>
            </Drawer>
        </div>
    );
};

export { CustomersOtpTable };
