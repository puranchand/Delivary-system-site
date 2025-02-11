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
    MenuTitle,
    Drawer
} from '@/components';
import { ColumnDef, Column, RowSelectionState } from '@tanstack/react-table';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import UsersData from '@/proway/data/UserSortTableData.json';
import { useLanguage } from '@/i18n';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { OrderCardTypes, OrderDetailCard } from '@/proway/components/OrderDetailCard';
import { Textarea } from '@/components/ui/textarea';
import InnerScrollDiv from '@/proway/components/InnerScrollDiv';
import { getLocalStorage, listWithUniqueId, setLocalStorage } from '@/lib/utils';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { handleMappedOutUserList } from '@/redux/usersSlice';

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
    startPoint?: string;
    endPoint?: string;
    status?: string;
}

interface IColumnFilterProps<TData, TValue> {
    column: Column<TData, TValue>;
}

const OrderProductType: OrderCardTypes = [
    { label: 'Operation ID', value: '27-1973-05' },
    { label: 'Order ID', value: '545-866-888' },
    { label: 'Collection Required', value: 'Yes' },
    { label: 'Order Status', value: 'Placed' },
    { label: 'Courier Zone', value: 'In-City' },
    { label: 'Date', value: '24-10-2024 14:15:00' },
    { label: 'Signature Required:', value: 'Yes' },
    { label: '2FA', value: 'No' },
];

const MappedOutMapTable = (props: any) => {
    const { dataList } = props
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

    const statusButtonByType: any = (btnName: string) => {
        if(btnName.toLowerCase() === "in-transit"){
            return (
                <button className="btn btn-xs text-sm yellow-btn-tab btn-outline rounded-2xl w-[90px] justify-center">
                    {btnName}
                </button>
            )
        }
        if (btnName.toLowerCase() === "on the way") {
            return (
                <button className="btn btn-xs btn-warning btn-outline rounded-2xl w-[90px] justify-center">
                    {btnName}
                </button>
            )
        } else {
            return (
                <button className="btn btn-xs btn-primary btn-outline rounded-2xl w-[80px] justify-center">
                    {btnName}
                </button>
            )
        }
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
                id: 'orderId',
                header: ({ column }) => <DataGridColumnHeader title="Order ID" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (
                        <div className="flex items-center gap-0">
                            <div className="flex flex-col gap-0.5">
                                <div className="text-sm font-medium mb-px whitespace-nowrap">
                                    <span className='min-w-12 inline-block'>{row.original.orderId}</span>
                                    <img
                                        src={toAbsoluteUrl('/media/app/info-icon.svg')}
                                        className='w-auto h-3.5 inline-block mx-2 cursor-pointer'
                                        alt="info-icon"
                                        onClick={() => toggleDrawer(true, 'Notes')}
                                    />
                                </div>
                            </div>
                        </div>
                    );
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'font-normal',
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
                }
            },
            {
                accessorFn: (row) => row.status,
                id: 'weight',
                header: ({ column }) => <DataGridColumnHeader title="Weight" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.weight;
                },
                meta: {
                    headerClassName: 'min-w-[80px]'
                }
            },
            {
                accessorFn: (row) => row.startPoint,
                id: 'startPoint',
                header: ({ column }) => <DataGridColumnHeader title="From" column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (
                        <div className="flex items-center gap-0">
                            <div className="flex flex-col gap-0.5">
                                {/* <Link to="" */}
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
                    cellClassName: 'font-normal',
                }
            },
            {
                id: 'endPoint',
                header: ({ column }) => <DataGridColumnHeader title="To" column={column} />,
                enableSorting: false,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (
                        <div className="flex items-center gap-0">
                            <div className="flex flex-col gap-0.5 whitespace-nowrap">
                                {/* <Link></Link> */}
                                <a href={row.original.toAddress} target='_blank' className="text-sm font-medium hover:text-primary-active mb-px">
                                    <span className='min-w-12 inline-block'>{row.original.endPoint}</span>
                                    <img src={toAbsoluteUrl('/media/app/link-icon.svg')} className='w-auto h-17 inline-block mx-2' alt="link-icon" />
                                </a>
                            </div>
                        </div>
                    );
                },
                meta: {
                    headerClassName: 'w-[90px]'
                }
            },
            {
                id: 'status',
                header: ({ column }) => <DataGridColumnHeader title="Status" column={column} />,
                enableSorting: false,
                cell: (info) => {
                    return (statusButtonByType(info.row.original.status));
                },
                meta: {
                    headerClassName: 'w-[60px]'
                }
            }
        ],
        []
    );

    const [searchInput, setSearchInput] = useState('');
    const [selectedData, setSelectedData] = useState([]);
    const [drawerTitle, setDrawerTitle] = useState("");
    const [open, setOpen] = useState(false);

    const PropsDataList:any = props?.dataList?.length ? props.dataList : [];
    const data: ITableData[] = useMemo(() => PropsDataList?.length ? listWithUniqueId(PropsDataList) :  listWithUniqueId(UsersData), []);

    const dispatch = useDispatch();
    const { mappedOutUserList } = useSelector((state: RootState) => state.users)
    const getUserList:any = getLocalStorage("mappedOutUserList");

    const getUserData = () => {
        if (!getUserList) {
            dispatch(handleMappedOutUserList(data))
            setLocalStorage("mappedOutUserList", data)
        } else {
            dispatch(handleMappedOutUserList(getUserList))
        }
    }

    useEffect(() => {
        getUserData()
    }, [])

    const handleRowSelection = (state: RowSelectionState) => {
        console.log(state, "state")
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
        dispatch(handleMappedOutUserList(updatedlist))
    }

    const toggleDrawer = (value: boolean, title: string) => {
        setDrawerTitle(title)
        setOpen(value)
    }

    const handleSubmit = (value:boolean, title:string) => {
        setOpen(value)
        toast(``, {
            description: "Order " + title,
            action: {
                label: 'close',
                onClick: () => console.log('close')
            },
            position: 'top-center',
            duration: 2000
        });
    }


    const Toolbar = () => {

        return (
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
                                <SelectItem value="older" className='whitespace-nowrap'>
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
        );
    };

    return (
        <div className='oparation-table mb-2'>
            <DataGrid
                columns={columns}
                data={mappedOutUserList}
                rowSelection={true}
                onRowSelectionChange={handleRowSelection}
                pagination={{ size: 10 }}
                // sorting={[{ id: 'users', desc: false }]}
                // toolbar={Toolbar()}
                layout={{ card: true, cellSpacing: 'xs' }}
            />
            <Drawer anchor={"right"} className="opration-details-drawer" open={open} onClose={() => toggleDrawer(false, '')}>
                <div className="">
                    <div className="flex-wrap gap-2 px-0 border-b-0">
                        <h3 className="card-title font-medium text-2xl my-2 mx-4">
                            {drawerTitle}
                        </h3>
                    </div>
                    <InnerScrollDiv heigth='calc(100vh - 240px)'>
                        <div className='mt-4'>
                            {[1, 2, 3, 4].map((item: any, i: number) => {
                                return (
                                    <div key={i} className='border-0 mx-2 px-0 custom-b-shadow rounded-lg mb-3 pt-2 border border-solid'>
                                        <div className="text-sm text-gray-600 pb-2 px-2 pe-1 w-full">
                                            {"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."}
                                    </div>
                                        </div>
                                )
                            })}
                        </div>
                    </InnerScrollDiv>
                    <div className="flex-wrap gap-2 px-0 border-b-0 mt-2 mx-2 absolute bottom-16 w-full">
                        <div className="text-sm text-gray-600 pb-2 px-2 pe-1">
                            {"Message"}
                        </div>
                        <div className="px-2">
                            <Textarea className="bg-neutral-100" placeholder='Type here' />
                        </div>
                    </div>
                    <div className="flex justify-between gap-2 px-0 border-b-0 mt-2 px-2 w-full bottom-5 absolute">
                        <button className="btn btn-sm btn-outline btn-secondary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(false, "")}>Cancel</button>
                        <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => handleSubmit(false, drawerTitle)}>{drawerTitle}</button>
                    </div>
                </div>
            </Drawer>
        </div>
    );
};

export { MappedOutMapTable };
