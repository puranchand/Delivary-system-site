/* eslint-disable prettier/prettier */
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    DataGrid,
    DataGridColumnHeader,
    KeenIcon,
    DataGridRowSelectAll,
    DataGridRowSelect,
    ContentLoader,
} from '@/components';
import { ColumnDef, Column, RowSelectionState } from '@tanstack/react-table';
// import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import CustomersData from '../data/CustomersData.json';
import { useLanguage } from '@/i18n';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ButtonByType } from './tableBtn';
import { Navbar } from '../components/OperationNav';
import { Separator } from '@/components/ui/separator';
import { RootState } from '@/redux/store';
import { useDispatch, useSelector } from 'react-redux';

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
    const { gotoDetailRoutePrefix, columnsList, dataList, pageSize, noToolBar = true, handleSelectData, toolbarRightBtn, searchKeys=[] } = props;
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
                    headerClassName: 'w-0 justify-center'
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'Action',
                header: ({ column }) => <div className="justify-center">{"Action"}</div>,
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
                    headerClassName: 'justify-center',
                    cellClassName: 'font-normal text-center',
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
                    headerClassName: 'justify-center',
                    cellClassName: 'font-normal text-center',
                }
            }
        ],
        []
    );

    const data: ITableData[] = useMemo(() => dataList?.length ? dataList : defaultTableData, []);
    const [tableList, setTableList] = useState(data);
    const [searchInput, setSearchInput] = useState('');
    const [selectedData, setSelectedData] = useState([]);

    const handleRowSelection = (state: RowSelectionState) => {
        const selectedRowIds: any = Object.keys(state);
        setSelectedData(selectedRowIds)
        handleSelectData(selectedRowIds)
    };

    const handleSearchTable = (e: any) => {
        e.preventDefault()
        setSearchInput(e.target.value)
        const updatedlist: any = data.filter((val: any) => (
            val?.[searchKeys[0]]?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
            val?.[searchKeys[1]]?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
            val?.[searchKeys[2]]?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
            val?.[searchKeys[3]]?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase())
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
                <div className="card-header flex-wrap gap-0 border-b-0 px-3">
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

                        {selectedData && selectedData.length ?
                            <div className="flex flex-wrap gap-2.5">
                                <Select defaultValue="">
                                    <SelectTrigger className="w-40" size="sm">
                                        <SelectValue placeholder="Select Country" />
                                    </SelectTrigger>
                                    <SelectContent className="w-40">
                                        <SelectItem value="Accept" className='text-left px-2'>
                                            Label Created
                                        </SelectItem>
                                        <SelectItem value="oldest" className='text-left px-2'>
                                            Cancel
                                        </SelectItem>
                                    </SelectContent>
                                </Select>

                                <Select defaultValue="">
                                    <SelectTrigger className="w-40" size="sm">
                                        <SelectValue placeholder="Select Governorate" />
                                    </SelectTrigger>
                                    <SelectContent className="w-40">
                                        <SelectItem value="Accept" className='text-left px-2'>
                                            Label Created
                                        </SelectItem>
                                        <SelectItem value="oldest" className='text-left px-2'>
                                            Cancel
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                                <button className="btn btn-sm btn-outline btn-primary">
                                    Add City
                                </button>
                            </div> : ""}
                        {toolbarRightBtn ? toolbarRightBtn : ""}
                    </div>
                </div>
            </div>

        );
    };

    const { isLoading } = useSelector((state: RootState) => state.auth)

    if (isLoading) {
        return (
            <div className={`oparation-table`}>
                <div className='w-full h-full flex justify-center items-center min-h-[300px]'>
                    <ContentLoader />
                </div>
            </div>

        )
    }

    return (
        <div className={`oparation-table mb-2 ${props.className}`}>
            <DataGrid
                columns={columnsList ? columnsList : columns}
                data={tableList}
                rowSelection={true}
                onRowSelectionChange={handleRowSelection}
                pagination={{ size: pageSize ? pageSize : 10 }}
                sorting={[{ id: 'users', desc: false }]}
                toolbar={noToolBar ? Toolbar() : ""}
                layout={{ card: true, cellSpacing: 'xs' }}
            />
        </div>
    );
};

export { CommonTable };
