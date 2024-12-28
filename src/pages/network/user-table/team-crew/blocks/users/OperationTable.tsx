/* eslint-disable prettier/prettier */
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { toAbsoluteUrl } from '@/utils';
import { DataGrid, DataGridColumnHeader, KeenIcon, useDataGrid, DataGridRowSelectAll, DataGridRowSelect } from '@/components';
import { ColumnDef, Column, RowSelectionState } from '@tanstack/react-table';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { IUsersData, UsersData } from './constant';


interface IColumnFilterProps<TData, TValue> {
    column: Column<TData, TValue>;
}

const OperationTable = () => {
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

    const columns = useMemo<ColumnDef<IUsersData>[]>(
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
                accessorFn: (row: IUsersData) => row,
                id: 'row',
                header: ({ column }) => <DataGridColumnHeader title="Action" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: false,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (
                        <div className="flex items-center gap-4">
                            <Link to="/account/security/privacy-settings" className="btn btn-sm btn-primary" >
                                <KeenIcon icon="eye" style={"outline"} />
                                View
                            </Link>
                            <button className="btn btn-sm btn-icon btn-clear btn-light">
                            <KeenIcon icon="dots-vertical" />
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
                accessorFn: (row: IUsersData) => row,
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
                accessorFn: (row: IUsersData) => row,
                id: 'orderId',
                header: ({ column }) => <DataGridColumnHeader title="Order ID" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (
                        <div className="flex items-center gap-4">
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
                accessorFn: (row: IUsersData) => row,
                id: 'orderDate',
                header: ({ column }) => <DataGridColumnHeader title="Order Date" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (
                        <div className="flex items-center gap-4">
                            <div className="flex flex-col gap-0.5">
                                <Link to="#" className="text-sm font-medium text-gray-900 hover:text-primary-active mb-px">
                                    {row.original.orderDate}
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
                accessorFn: (row: IUsersData) => row,
                id: 'collectionRequired',
                header: ({ column }) => <DataGridColumnHeader title="Collection Required" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.collectionRequired;
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'text-gray-800 font-normal',
                }
            },
            {
                accessorFn: (row: IUsersData) => row,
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
                    headerClassName: 'min-w-[80px]'
                }
            },
            {
                accessorFn: (row) => row.carrierZone,
                id: 'carrierZone',
                header: ({ column }) => <DataGridColumnHeader title="Carrier Zone" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.carrierZone;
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
                        <div className="flex items-center gap-4">
                            <div className="flex flex-col gap-0.5">
                                <Link to="#" className="text-sm font-medium text-gray-900 hover:text-primary-active mb-px">
                                    {row.original.from}
                                </Link>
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

                        <div className="flex items-center gap-4">
                            <div className="flex flex-col gap-0.5">
                                <Link to="#" className="text-sm font-medium text-gray-900 hover:text-primary-active mb-px">
                                    {row.original.to}
                                </Link>
                            </div>
                        </div>
                    );
                },
                meta: {
                    headerClassName: 'w-[60px]'
                }
            },
            {
                id: 'Status',
                header: ({ column }) => <DataGridColumnHeader title="Status" column={column} />,
                enableSorting: false,
                cell: () => {
                    return (
                        <button className="btn btn-sm btn-light">
                            Placed
                        </button>
                    );
                },
                meta: {
                    headerClassName: 'w-[60px]'
                }
            }
        ],
        []
    );

    const data: IUsersData[] = useMemo(() => UsersData, []);

    const handleRowSelection = (state: RowSelectionState) => {
        const selectedRowIds = Object.keys(state);

        if (selectedRowIds.length > 0) {
            toast(`Total ${selectedRowIds.length} are selected.`, {
                description: `Selected row IDs: ${selectedRowIds}`,
                action: {
                    label: 'Undo',
                    onClick: () => console.log('Undo')
                }
            });
        }
    };

    const Toolbar = () => {
        const { table } = useDataGrid();
        const [searchInput, setSearchInput] = useState('');

        return (
            <div className="card-header flex-wrap gap-2 border-b-0 px-5">
                <h3 className="card-title font-medium text-sm">Showing 20 of 68 users</h3>

                <div className="flex flex-wrap gap-2 lg:gap-5">
                    <div className="flex">
                        <label className="input input-sm">
                            <KeenIcon icon="magnifier" />
                            <input
                                type="text"
                                placeholder="Search users"
                                value={searchInput}
                                onChange={(e) => setSearchInput(e.target.value)}
                            />
                        </label>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                        <Select defaultValue="active">
                            <SelectTrigger className="w-28" size="sm">
                                <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent className="w-32">
                                <SelectItem value="active">Active</SelectItem>
                                <SelectItem value="disabled">Disabled</SelectItem>
                                <SelectItem value="pending">Pending</SelectItem>
                            </SelectContent>
                        </Select>

                        <Select defaultValue="latest">
                            <SelectTrigger className="w-28" size="sm">
                                <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent className="w-32">
                                <SelectItem value="latest">Latest</SelectItem>
                                <SelectItem value="older">Older</SelectItem>
                                <SelectItem value="oldest">Oldest</SelectItem>
                            </SelectContent>
                        </Select>

                        <button className="btn btn-sm btn-outline btn-primary">
                            <KeenIcon icon="setting-4" /> Filters
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <DataGrid
            columns={columns}
            data={data}
            rowSelection={true}
            onRowSelectionChange={handleRowSelection}
            pagination={{ size: 5 }}
            sorting={[{ id: 'users', desc: false }]}
            toolbar={<Toolbar />}
            layout={{ card: true }}
        />
    );
};

export { OperationTable };
