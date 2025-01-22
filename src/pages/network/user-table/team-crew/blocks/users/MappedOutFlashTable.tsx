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
import { useLanguage } from '@/i18n';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import UsersData from '@/proway/data/UserMappedOutFlashData.json';

interface ITableData {
    fromAddress: string | undefined;
    toAddress: string | undefined;
    id: any;
    mappedOutId?: string;
    planId?: string;
    operationID?: string;
    orderDate?: string;
    EstimatedDistance?: string;
    typeOfVehicle?: string;
    ETA?: string;
    noOfItems?: string;
    weight?: string;
    driver?: string;
    courierZone?: string;
    startPoint?: string;
    endPoint?: string;
    status?: string;
}

interface IColumnFilterProps<TData, TValue> {
    column: Column<TData, TValue>;
}

const MappedOutFlashTable = (props: any) => {
    const { gotoDetailRoutePrefix, UsersData } = props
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

    const statusButtonByType: any = (btnName: string) => {
        if (btnName.toLowerCase() === "planned") {
            return (
                <button className="btn btn-xs btn-primary btn-outline rounded-2xl w-[80px] justify-center">
                    {btnName}
                </button>
            )
        }else{
            return (
                <button className="btn btn-xs btn-success btn-outline rounded-2xl w-[90px] justify-center">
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
                id: 'Action',
                header: ({ column }) => <DataGridColumnHeader title="Action" column={column} />,
                enableSorting: false,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (
                        <div className="flex items-center gap-0">
                            <Link to={`${gotoDetailRoutePrefix}/order-details/${row.original.id}/mapped-out-summary`} className="h-[23px] w-[79px] rounded btn btn-sm btn-outline btn-primary  no-hover" >
                                {/* <KeenIcon icon="eye" style={"outline"} /> */}
                                <img src={"/media/app/opration-icon//blue-eye.svg"} className="h-[14px] w-auto inline-block mr-1" alt='view-details' />
                                View
                            </Link>
                            <button className="btn-clear h-[23px] w-[23px] rounded btn btn-sm btn-outline">
                                <Menu>
                                    <MenuItem
                                        toggle="dropdown"
                                        trigger="click"
                                        dropdownProps={{
                                            placement: isRTL() ? 'bottom-start' : 'bottom-end',
                                            modifiers: [
                                                {
                                                    name: 'offset',
                                                    options: {
                                                        offset: isRTL() ? [0, -10] : [0, 10] // [skid, distance]
                                                    }
                                                }
                                            ]
                                        }}
                                    >
                                        <MenuToggle className="yellow-btn-tab h-[23px] w-[23px] btn-icon btn-primary rounded btn-light">
                                            <KeenIcon icon="dots-vertical" />
                                        </MenuToggle>
                                        <MenuSub className="menu-default toolbar-list" rootClassName="w-full max-w-[180px]">
                                            <MenuItem onClick={() => handleActionWithType("Complete Plan", row.original)}>
                                                <MenuLink className='px-0 me-0 ms-0' >
                                                    <MenuIcon>
                                                        <img
                                                            src={"/media/app/grey-checked.svg"}
                                                            className='h-[18] w-auto inline-block mr-2'
                                                            alt="check-mark"
                                                        />
                                                    </MenuIcon>
                                                    <MenuTitle>Complete Plan</MenuTitle>
                                                </MenuLink>
                                            </MenuItem>
                                            <MenuItem onClick={() => handleActionWithType("Unassign", row.original)}>
                                                <MenuLink className='px-0 me-0 ms-0'>
                                                    <MenuIcon>
                                                        <img
                                                            src={"/media/app/unAssign-user.svg"}
                                                            className='h-[18] w-auto inline-block mr-2'
                                                            alt="check-mark"
                                                        />
                                                    </MenuIcon>
                                                    <MenuTitle className='whitespace-nowrap'>Unassign</MenuTitle>
                                                </MenuLink>
                                            </MenuItem>
                                            <MenuItem onClick={() => handleActionWithType("Change Driver", row.original)}>
                                                <MenuLink className='px-0 me-0 ms-0'>
                                                    <MenuIcon>
                                                        <img
                                                            src={"/media/app/grey-cross.svg"}
                                                            className='h-[18] w-auto inline-block mr-2'
                                                            alt="check-mark"
                                                        />
                                                    </MenuIcon>
                                                    <MenuTitle>Change Driver</MenuTitle>
                                                </MenuLink>
                                            </MenuItem>
                                            <MenuItem onClick={() => handleActionWithType("Cancel Mapped out", row.original)}>
                                                <MenuLink className='px-0 me-0 ms-0'>
                                                    <MenuIcon>
                                                        <img
                                                            src={"/media/app/grey-cross.svg"}
                                                            className='h-[18] w-auto inline-block mr-2'
                                                            alt="check-mark"
                                                        />
                                                    </MenuIcon>
                                                    <MenuTitle>Cancel Mapped out</MenuTitle>
                                                </MenuLink>
                                            </MenuItem>
                                        </MenuSub>
                                    </MenuItem>
                                </Menu>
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
                accessorFn: (row: ITableData) => row,
                id: 'mappedOutId',
                header: ({ column }) => <DataGridColumnHeader title="Mapped Out ID" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (
                        <div className="flex items-center gap-0">
                            <div className="flex flex-col gap-0.5">
                                <Link to="#" className="text-sm font-medium text-gray-900 hover:text-primary-active mb-px">
                                    {row.original.mappedOutId}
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
                accessorFn: (row: ITableData) => row,
                id: 'planId',
                header: ({ column }) => <DataGridColumnHeader title="Plan ID" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (
                        <div className="flex items-center gap-0">
                            <div className="flex flex-col gap-0.5">
                                <Link to="#" className="text-sm font-medium text-gray-900 hover:text-primary-active mb-px">
                                    {row.original.planId}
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
                accessorFn: (row: ITableData) => row,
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
                accessorFn: (row: ITableData) => row,
                id: 'noOfItems',
                header: ({ column }) => <DataGridColumnHeader title="No. of Items" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (
                        <div className="flex items-center gap-0">
                            <div className="flex flex-col gap-0.5">
                                <Link to="#" className="text-sm font-medium text-gray-900 hover:text-primary-active mb-px">
                                    {row.original.noOfItems}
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
                accessorFn: (row: ITableData) => row,
                id: 'EstimatedDistance',
                header: ({ column }) => <DataGridColumnHeader className='whitespace-break-spaces' title="Estimated Distance" column={column} />,
                enableSorting: false,
                cell: (info) => {
                    return info.row.original.EstimatedDistance;
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'text-gray-800 font-normal',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'ETA',
                header: ({ column }) => <DataGridColumnHeader title="ETA(HH:MM)" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.ETA;
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'text-gray-800 font-normal',
                }
            },

            {
                accessorFn: (row) => row.weight,
                id: 'Weight',
                header: ({ column }) => <DataGridColumnHeader title="Total Weight" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.weight;
                },
                meta: {
                    headerClassName: 'min-w-[80px]'
                }
            },
            {
                accessorFn: (row) => row.typeOfVehicle,
                id: 'typeOfVehicle',
                header: ({ column }) => <DataGridColumnHeader title="Type Of Vehicle" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.typeOfVehicle ? info.row.original.typeOfVehicle : <span>-</span>;
                },
                meta: {
                    headerClassName: 'min-w-[80px]',
                }
            },
            {
                accessorFn: (row) => row.driver,
                id: 'driver',
                header: ({ column }) => <DataGridColumnHeader title="Driver" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.driver ? info.row.original.driver : <span>-</span>;
                },
                meta: {
                    headerClassName: 'min-w-[135px]',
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
                accessorFn: (row) => row.startPoint,
                id: 'startPoint',
                header: ({ column }) => <DataGridColumnHeader title="Start Point" column={column} />,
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
                header: ({ column }) => <DataGridColumnHeader title="End Point" column={column} />,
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

                    {selectedData && selectedData.length ? 
                    <div className="flex flex-wrap gap-1">
                        <Select defaultValue="">
                            <SelectTrigger className="w-44" size="sm">
                                <SelectValue placeholder="Select Action" />
                            </SelectTrigger>
                            <SelectContent className="w-44">
                                <SelectItem value="Complete Plan" className='text-left m-0'>
                                    <img
                                        src={"/media/app/grey-checked.svg"}
                                        className='h-[18] w-auto inline-block mr-2'
                                        alt="check-mark"
                                    />
                                    Journey Assigned
                                </SelectItem>
                                <SelectItem value="Unassign">
                                    <img
                                        src={"/media/app/unAssign-user.svg"}
                                        className='h-[18] w-auto inline-block mr-2'
                                        alt="check-mark"
                                    />
                                   Journey Started
                                </SelectItem>
                                <SelectItem value="Change Driver">
                                    <img
                                        src={"/media/app/grey-cross.svg"}
                                        className='h-[18] w-auto inline-block mr-2'
                                        alt="check-mark"
                                    />
                                    Journey Ended
                                </SelectItem>
                                <SelectItem value="Cancel Mapped out">
                                    <img
                                        src={"/media/app/grey-cross.svg"}
                                        className='h-[18] w-auto inline-block mr-2'
                                        alt="check-mark"
                                    />
                                    Journey Canceled
                                </SelectItem>
                                <SelectItem value="Cancel Mapped out">
                                    <img
                                        src={"/media/app/grey-cross.svg"}
                                        className='h-[18] w-auto inline-block mr-2'
                                        alt="check-mark"
                                    />
                                    Journey Awaiting Resolution
                                </SelectItem>
                            </SelectContent>
                        </Select>

                        <button className="btn btn-sm btn-outline btn-primary mx-2">
                            {/* <KeenIcon icon="setting-4" /> */}
                            Submit
                        </button>
                        <button className="btn btn-sm btn-outline yellow-btn-tab mr-2">
                            {/* <KeenIcon icon="setting-4" /> */}
                            Unassign
                        </button>
                        <button className="btn btn-sm btn-outline btn-success border-solid border">
                            {/* <KeenIcon icon="setting-4" /> */}
                            Change Driver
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
                sorting={[{ id: 'users', desc: false }]}
                toolbar={Toolbar()}
                layout={{ card: true, cellSpacing: 'xs' }}
            />
        </div>
    );
};

export { MappedOutFlashTable };
