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
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { getLocalStorage, listWithUniqueId, setLocalStorage } from '@/lib/utils';
import { handleOrderUserList } from '@/redux/usersSlice';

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

const OperationBatchTable = (props: any) => {
    const { btnClass = "", searchKeys = [], dataList = [] } = props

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

    const columns = useMemo<ColumnDef<ITableData>[]>(
        () => [
            {
                accessorKey: 'id',
                header: () => <DataGridRowSelectAll />,
                cell: ({ row }) => <DataGridRowSelect row={row} />,
                enableSorting: false,
                enableHiding: false,
                meta: {
                    headerClassName: 'w-0 p-0.5 px-0.5 justify-center',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'operationID',
                header: ({ column }) => <div className='whitespace-nowrap text-center'>Operation ID</div>,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.operationID;
                },
                meta: {
                    className: 'min-w-[100px] p-0',
                    cellClassName: 'font-normal p-0.5 whitespace-nowrap text-center text-xs',
                    headerClassName: 'p-0.5 justify-center'
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'orderId',
                header: ({ column }) => <div className='whitespace-nowrap text-center'>Order ID</div>,
                // <DataGridColumnHeader title="Order ID" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return row.original.orderId;
                },
                meta: {
                    className: 'whitespace-nowrap text-center',
                    cellClassName: 'font-normal p-0.5 whitespace-nowrap text-center text-xs',
                    headerClassName: 'p-0.5 justify-center'
                }
            },
            {
                accessorFn: (row) => row.dimensions,
                id: 'dimensions',
                header: ({ column }) => <div className='whitespace-nowrap text-center'>Dimensions</div>,
                // <DataGridColumnHeader title="Dimensions" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.dimensions;
                },
                meta: {
                    className: 'whitespace-nowrap text-center lg:hidden',
                    cellClassName: 'font-normal p-0.5 whitespace-nowrap text-center text-xs lg:hidden',
                    headerClassName: 'min-w-[80px] p-0.5 justify-center lg:hidden',
                }
            },
            {
                accessorFn: (row) => row.status,
                id: 'weight',
                header: ({ column }) => <div className='whitespace-nowrap text-center'>Weight</div>,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.weight;
                },
                meta: {
                    className: 'whitespace-nowrap text-center',
                    cellClassName: 'font-normal p-0.5 whitespace-nowrap text-center text-xs',
                    headerClassName: 'min-w-[50px] p-0.5 justify-center'
                }
            },
            {
                accessorFn: (row) => row.courierZone,
                id: 'courierZone',
                header: ({ column }) => <div className='whitespace-nowrap text-center'>Courier Zone</div>,
                // <DataGridColumnHeader title="Courier Zone" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.courierZone;
                },
                meta: {
                    className: 'whitespace-nowrap text-center lg:hidden',
                    cellClassName: 'font-normal p-0.5 whitespace-nowrap text-center text-xs lg:hidden',
                    headerClassName: 'min-w-[80px] p-0.5 justify-center lg:hidden'
                }
            },
            {
                accessorFn: (row) => row.from,
                id: 'from',
                header: ({ column }) => <div className='whitespace-nowrap text-center'>From</div>,
                // <DataGridColumnHeader title="From" column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (
                        <div className="flex items-center gap-2">
                            <div className="flex flex-col gap-0.5">
                                {/* <Link to="" */}
                                <a href={row.original.fromAddress} target='_blank' className="text-xs font-medium hover:text-primary-active mb-px whitespace-nowrap">
                                    <span className='min-w-10 inline-block'>{row.original.from}</span>
                                    <img src={toAbsoluteUrl('/media/app/link-icon.svg')} className='w-auto h-17 inline-block mx-2' alt="link-icon" />
                                </a>
                            </div>
                        </div>
                    );
                },
                meta: {
                    className: 'whitespace-nowrap text-center',
                    cellClassName: 'font-normal p-0.5 whitespace-nowrap text-center text-xs',
                    headerClassName: 'min-w-[80px] p-0.5 justify-center',
                }
            },
            {
                id: 'to',
                header: ({ column }) => <div className='whitespace-nowrap text-center'>To</div>,
                // <DataGridColumnHeader title="To" column={column} />,
                enableSorting: false,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (

                        <div className="flex items-center gap-4">
                            <div className="flex flex-col gap-0.5 whitespace-nowrap">
                                {/* <Link></Link> */}
                                <a href={row.original.toAddress} target='_blank' className="text-xs font-medium hover:text-primary-active mb-px">
                                    <span className='min-w-10 inline-block'>{row.original.to}</span>
                                    <img src={toAbsoluteUrl('/media/app/link-icon.svg')} className='w-auto h-17 inline-block mx-2' alt="link-icon" />
                                </a>
                            </div>
                        </div>
                    );
                },
                meta: {
                    className: 'whitespace-nowrap text-center',
                    cellClassName: 'font-normal p-0.5 whitespace-nowrap text-center text-xs',
                    headerClassName: 'w-[80px] p-0.5 justify-center'
                }
            },
        ],
        []
    );



    // const data: ITableData[] = useMemo(() => PropsDataList?.length ? listWithUniqueId(PropsDataList) : listWithUniqueId(UsersData), []);

    const data: ITableData[] = useMemo(() => dataList?.length ? listWithUniqueId(dataList) : listWithUniqueId(UsersData), []);
        const [tableList, setTableList] = useState(data);

    const [searchInput, setSearchInput] = useState('');
    const [selectedData, setSelectedData] = useState([]);

    const handleRowSelection = (state: RowSelectionState) => {
        const selectedRowIds: any = Object.keys(state);
        setSelectedData(selectedRowIds)
    };

    const handleSearchTable = (e: any) => {
        e.preventDefault();
        setSearchInput(e.target.value)
        let updatedlist: any = [];

        if (!searchKeys?.length) {
            updatedlist = data.filter((val: any) => (val?.operationID?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
                val?.collectionID?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
                val?.orderId?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase())
            ));
        } else {
            updatedlist = data.filter((val: any) => (
                val?.[searchKeys[0]]?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
                val?.[searchKeys[1]]?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
                val?.[searchKeys[2]]?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
                val?.[searchKeys[3]]?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase())
            ));
        }

        setTableList(updatedlist)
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
                    
                    {selectedData?.length ?
                        <button className={`btn btn-sm btn-outline min-w-[100px] justify-center ${btnClass ? btnClass : "btn-primary"}`}>
                            {props.btnTitle}
                        </button>
                    : ""}
                </div>
            </div>
        );
    };

    return (
        <div className='Operation-Batch-split-Table mb-2'>
            <DataGrid
                columns={columns}
                data={tableList}
                rowSelection={true}
                onRowSelectionChange={handleRowSelection}
                pagination={{ size: 5 }}
                sorting={[{ id: 'users', desc: false }]}
                toolbar={Toolbar()}
                layout={{ card: true, cellSpacing: 'xs' }}
            />
        </div>
    );
};

export { OperationBatchTable };
function dispatch(arg0: { payload: any; type: "users/handleOrderUserList"; }) {
    throw new Error('Function not implemented.');
}

