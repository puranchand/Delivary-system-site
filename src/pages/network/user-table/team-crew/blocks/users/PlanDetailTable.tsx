/* eslint-disable prettier/prettier */
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
// import { toAbsoluteUrl } from '@/utils';
import {
    DataGrid, DataGridColumnHeader, KeenIcon, DataGridRowSelectAll, DataGridRowSelect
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
    from?: string;
    to?: string;
    status?: string;
}

interface IColumnFilterProps<TData, TValue> {
    column: Column<TData, TValue>;
}

const PlanDetailTable = (props: any) => {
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
                    return row.original.orderId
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
            }
        ],
        []
    );


    const data: ITableData[] = useMemo(() => props?.dataList?.length ? props.dataList : UsersData, []);
    const [tableList, setTableList] = useState(data);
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
        setTableList(updatedlist)
    }

    return (
        <div className='oparation-table mb-2'>
            <DataGrid
                columns={columns}
                data={tableList}
                rowSelection={true}
                onRowSelectionChange={handleRowSelection}
                // pagination={{ size: 10 }}
                // sorting={[{ id: 'users', desc: false }]}
                // toolbar={Toolbar()}
                layout={{ card: true, cellSpacing: 'xs' }}
            />
        </div>
    );
};

export { PlanDetailTable };
