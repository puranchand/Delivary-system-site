/* eslint-disable prettier/prettier */
import { useMemo, useState } from 'react';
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
import UsersData from '@/proway/data/UserSortTableData.json';
import { useLanguage } from '@/i18n';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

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
                                <Link to="#" className="text-sm font-medium text-gray-900 hover:text-primary-active mb-px">
                                    {row.original.orderId}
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
                    cellClassName: 'text-gray-800 font-normal',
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


    const data: ITableData[] = useMemo(() => dataList?.length ? dataList : UsersData, []);
    const [tableList, setTableList] = useState(data);
    const [searchInput, setSearchInput] = useState('');
    const [selectedData, setSelectedData] = useState([]);

    const handleRowSelection = (state: RowSelectionState) => {
        console.log(state, "state")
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
                // sorting={[{ id: 'users', desc: false }]}
                // toolbar={Toolbar()}
                layout={{ card: true, cellSpacing: 'xs' }}
            />
        </div>
    );
};

export { MappedOutMapTable };
