/* eslint-disable prettier/prettier */
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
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

const defaultTableData = CustomersData.customerList


export interface ITableData {
    EstimatedDistance: string;
    ETA: string;
    shipmentID?: string;
    orderDate?: string;
    driver?: string;
    email?: string;
    phoneNumber?: string;
    walletBalance?: string;
    totalOrders?: string;
    weight?: string;
    noOfItems?: string;
    typeOfVehicle?: string;
    otp?: string;
    fromAddress: string | undefined;
    toAddress: string | undefined;
    id: any;
    orderId?: string;
    operationID?: string;
    mappedOutId?: string;
    collectionRequired?: string;
    collectionID?: string;
    dimensions?: string;
    courierZone?: string;
    from?: string;
    to?: string;
    status?: string;
}

export interface IColumnFilterProps<TData, TValue> {
    column: Column<TData, TValue>;
}

const CommonTable = (props: any) => {
    const { gotoDetailRoutePrefix, columnsList, pageSize } = props;
    const { isRTL } = useLanguage();

    // const ColumnInputFilter = <TData, TValue>({ column }: IColumnFilterProps<TData, TValue>) => {
    //     return (
    //         <Input
    //             placeholder="Filter..."
    //             value={(column.getFilterValue() as string) ?? ''}
    //             onChange={(event) => column.setFilterValue(event.target.value)}
    //             className="h-9 w-full max-w-40"
    //         />
    //     );
    // };

    // const handleActionWithType = (type: string, data: any) => {
    //     console.log(type, data, "=====>")
    // }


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

    const data: ITableData[] = useMemo(() => props?.dataList?.length ? props.dataList : defaultTableData, []);
    // console.log(data, "data--->")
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
        const updatedlist: any = defaultTableData.filter((val: any) => (val?.operationID?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
            val?.collectionID?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
            val?.orderId?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase())
        ));
        setTableList(updatedlist)
    }


    const Toolbar = () => {

        return (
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
        );
    };

    return (
        <div className={`oparation-table mb-2 ${props.className}`}>
            <DataGrid
                columns={columnsList ? columnsList : columns}
                data={tableList}
                rowSelection={true}
                onRowSelectionChange={handleRowSelection}
                pagination={{ size: pageSize ? pageSize : 10 }}
                sorting={[{ id: 'users', desc: false }]}
                toolbar={Toolbar()}
                layout={{ card: true, cellSpacing: 'xs' }}
            />
        </div>
    );
};

export { CommonTable };
