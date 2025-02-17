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
                    headerClassName: 'w-0'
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
                    cellClassName: 'font-normal',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'orderId',
                header: ({ column }) => <DataGridColumnHeader title="Order ID" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return row.original.orderId;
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
                accessorFn: (row) => row.courierZone,
                id: 'courierZone',
                header: ({ column }) => <DataGridColumnHeader title="Courier Zone" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.courierZone;
                },
                meta: {
                    headerClassName: 'min-w-[80px]'
                }
            },
            {
                accessorFn: (row) => row.from,
                id: 'from',
                header: ({ column }) => <DataGridColumnHeader title="From" column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (
                        <div className="flex items-center gap-2">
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

                        <div className="flex items-center gap-4">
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
                    headerClassName: 'w-[90px]'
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

