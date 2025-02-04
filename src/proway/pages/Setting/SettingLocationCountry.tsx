import React, { useEffect, useMemo, useState } from "react";
import { BreadcrumbTypes } from "@/components";
import Setting from "./Setting";
import { CommonTable } from "@/proway/tables/CommonTable";
import { userDataByTitle } from "@/lib/utils";
import SettingUserData from "../../data/settingData.json";
import {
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
    Container
} from '@/components';
import { Column, ColumnDef } from "@tanstack/react-table";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { ButtonByType } from "@/proway/tables/tableBtn";
import { useLanguage } from "@/i18n";
import { toAbsoluteUrl } from "@/utils";
import { INavbarMenuItems } from "@/layouts/demo5";
import { ModalComponent } from "@/proway/components/ModalComponent";
import { DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDispatch } from "react-redux";
import { handleLoading } from "@/redux/authSlice";

const routeConfig: BreadcrumbTypes = [
    {
        title: 'Settings',
        path: '/settings/users',
        active: true,
    },
    {
        title: 'Locations',
        path: '/settings/locations',
        active: true
    },
]

const dataItems: INavbarMenuItems = [
    {
        title: 'Country',
        path: '/settings/locations/country',
    },
    {
        title: 'Governorate',
        path: '/settings/locations/governorate',
    },
    {
        title: 'City',
        path: '/settings/locations/city',
    }
];

const demoData: any = {
    shipmentID: "01-256-88",
    firstName: "Olvera Nules",
    lastName: "Last Name",
    userName: "Olvera Nules",
    email: "Olvera@gmail.com",
    phoneNumber: "+964 7701440022",
    walletBalance: "400$",
    totalOrders: "40",
    countryCallingCode: "+93",
    countryCode: "AF",
    otp: "123456",
    cityId: "05-276-25",
    orderId: "01-231-87",
    operationID: "Olvera Nules",
    planId: "01-256-88",
    dimensions: "10 x 13 x 12",
    CollectionID: "12-875-620",
    collectionRequired: "Yes",
    orderDate: "24-10-2024",
    ETA: "02:30",
    EstimatedDistance: "15km",
    typeOfVehicle: "Car",
    noOfItems: "10",
    weight: "14 kg",
    driver: "Karrwan Khalid",
    courierZone: "In-City",
    from: "Erbil",
    to: "Hillah",
}

const makeUniqueId = (index:any) => {
    const unique = Math.random().toString(16).slice(2)
    return `${unique}${index}`
}



const UserListByLocation = userDataByTitle(SettingUserData, "users");



const SettingUserDataIdUodate = UserListByLocation.map((res:any, i:number) => ({...res, id: makeUniqueId(i) }))
console.log(SettingUserDataIdUodate, "SettingUserDataIdUodate")

interface ITableData {
    countryID?: string;
    countryCode?: string;
    orderDate?: string;
    driver?: string;
    email?: string;
    phoneNumber?: string;
    walletBalance?: string;
    totalOrders?: string;
    country?: string;
    countryCallingCode?: string;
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

interface IColumnFilterProps<TData, TValue> {
    column: Column<TData, TValue>;
}



const SettingLocationCountry = () => {
    const dispatch = useDispatch();
    const { isRTL } = useLanguage();

    const [isOpen, setIsOpen] = useState(false);
    const [state, setState] = useState({
        id: "",
        country: "",
        city: "",
        governorate: "",
        status: "",
    });
    const [userdataList, setUserDataList] = useState([])
    const [selectedUser, setSelectedUser] = useState({})

    useEffect(() => {
        if (!userdataList?.length) {    
            setUserDataList(SettingUserDataIdUodate)
        }
    }, [])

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
                id: 'Action',
                header: ({ column }) => <div className=" text-center">{"Action"}</div>,
                enableSorting: false,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return (
                        <div className="flex items-center justify-center gap-0">
                            <button onClick={() => handleAddEdit(row.original)} className="h-[23px] w-[79px] rounded btn btn-sm btn-outline btn-primary  no-hover" >
                                <img src={"/media/app/blue-pencil.svg"} className="h-[14px] w-auto inline-block mr-1" alt='view-details' />
                                Edit
                            </button>
                            <button onClick={() => handleDelete(row.original, userdataList)} className="h-[23px] w-auto rounded btn btn-sm btn-outline btn-danger ml-2  no-hover ps-1">
                                <img src={"/media/app/red-delete-icon.svg"} className="h-[14px] w-auto inline-block mr-1" alt='view-details' />
                                Delete
                            </button>
                        </div>
                    );
                },
                meta: {
                    headerClassName: 'text-center',
                    className: 'min-w-[200px]',
                    cellClassName: 'font-normal',
                }
            },
            {
                accessorFn: (row: ITableData) => row.countryID,
                id: 'countryID',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="Country ID" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.countryID;
                },
                meta: {
                    headerClassName: 'min-w-[100px]',
                    cellClassName: 'font-normal text-center',
                }
            },
            {
                accessorFn: (row) => row.country,
                id: 'country',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="Country Name" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.country;
                },
                meta: {
                    headerClassName: 'min-w-[80px]',
                    cellClassName: 'font-normal text-center',
                }
            },
            {
                accessorFn: (row) => row.countryCallingCode,
                id: 'countryCallingCode',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="Country Calling Code" column={column} />,
                enableSorting: true,
                cell: (info) => {
                    return info.row.original.countryCallingCode;
                },
                meta: {
                    headerClassName: 'min-w-[80px]',
                    cellClassName: 'font-normal text-center',
                }
            },
            {
                accessorFn: (row: ITableData) => row,
                id: 'countryCode',
                header: ({ column }) => <DataGridColumnHeader className='justify-center' title="Country Code" filter={<ColumnInputFilter column={column} />} column={column} />,
                enableSorting: true,
                cell: ({ row }) => {  // 'row' argumentini cell funksiyasiga qo'shdik
                    return row.original.countryCode
                },
                meta: {
                    className: 'min-w-[100px]',
                    cellClassName: 'font-normal whitespace-nowrap text-center',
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
                    headerClassName: 'w-[60px]',
                    cellClassName: 'text-center'
                }
            }
        ],
        []
    );




    const handleChange = (value: any, type: string) => {
        setState({
            ...state,
            [type]: value
        })
    }

    const handleCancel = () => {
        setIsOpen(false)
        setState({
            id: "",
            country: "",
            city: "",
            governorate: "",
            status: "",
        })
    }


    const updateOrAdd = (arr: any, key: string, newItem: any) => {
        // get the new item key]

        // get the object have the same key
        const find = arr?.length && arr.find((item: any) => item[key] === newItem[key]);

        if (find) { // the find object is a reference type
            const ItemIndex = arr.findIndex((x:any) => x[key] === newItem[key]);
            arr[ItemIndex] = { ...find, ...newItem } // update the value
        } else {
            arr.push(newItem); // push new item if there is no object have the same key 
        }

        return arr;
    }


    const handleSubmit = () => {
       
        let updatedList = [];
        dispatch(handleLoading(true))
        if (state?.id) {
            updatedList = updateOrAdd(userdataList, "id", { ...state, ...demoData })
        } else {
            const newId = userdataList?.length + 1
            updatedList = updateOrAdd(userdataList, "id", { ...state, ...demoData, id: newId.toString() })
        }
        setUserDataList(updatedList)
        setIsOpen(false)
        setTimeout(() => {
            dispatch(handleLoading(false))
        }, 1000)
        
    }

    const handleAddEdit = (data:any) => {
        setIsOpen(true)
        setState(data)
    }

    const handleDelete = (data:any, list:any) => {
        console.log(userdataList, "userdataList---->", data, list)
        if(userdataList?.length){
            dispatch(handleLoading(true))
            const updatedList = userdataList.filter((val:any) => val?.id !== data.id)
            console.log(updatedList, "909090")
            setTimeout(() => {
                dispatch(handleLoading(false))
            }, 1000)
        }
      
      
        // setUserDataList(updatedList)
    }

    return (
        <>
            <Setting
                pageTitle={"Country"}
                totalCount={userdataList?.length}
                breadcrumbRoutes={routeConfig}
                navRoutes={dataItems}
            >
                <Container>
                    {userdataList?.length ?
                        <CommonTable
                            gotoDetailRoutePrefix="/setting"
                            columnsList={columns}
                            dataList={userdataList}
                            navRoutes={dataItems}
                            toolbarRightBtn={
                                <button className="btn btn-sm btn-outline btn-primary" onClick={() => handleAddEdit({})}>
                                    Add City
                                </button>
                            }
                        />
                        : ""
                    }
                    
                </Container>
            </Setting>
            <ModalComponent
                open={isOpen}
                onOpenChange={() => setIsOpen(!isOpen)}
                className={`setting-location-update-modal rounded-2xl`}
                content={
                    <div className="h-full max-w-[632px] w-full py-2">
                        <DialogHeader className="py-0 ps-0 pe-0 border-0 mb-4">
                            <DialogTitle className="text-2xl">Add City</DialogTitle>
                            <DialogDescription>
                                <img src="/media/app/close-icon.svg" className="w-[22px] h-auto cursor-pointer" alt="close-icon" onClick={() => setIsOpen(false)} />
                            </DialogDescription>
                        </DialogHeader>
                        <div className="input-with-label mb-2">
                            <div className="mr-4">Country</div>
                            <div className="input input-sm w-full h-[51px]">
                                <input
                                    type="text"
                                    placeholder="Country"
                                    value={state?.country}
                                    onChange={(e) => handleChange(e.target.value, "country")}
                                />
                            </div>
                        </div>
                        <div className="input-with-label mb-2">
                            <div className="mr-4">Governorate</div>
                            <div className="input input-sm w-full h-[51px]">
                                <input
                                    type="text"
                                    placeholder="governorate"
                                    value={state?.governorate}
                                    onChange={(e) => handleChange(e.target.value, "governorate")}
                                />
                            </div>
                        </div>
                        <div className="input-with-label mb-2">
                            <div className="mr-4">City Name  </div>
                            <div className="input input-sm w-full h-[51px]">
                                <input
                                    type="text"
                                    placeholder="City Name"
                                    value={state?.city}
                                    onChange={(e) => handleChange(e.target.value, "city")}
                                />
                            </div>
                        </div>
                        <div className="input-with-label mb-2">
                            <div className="mr-4">Status</div>
                            <div className="flex flex-wrap gap-2.5 h-[51px] w-full">
                                <Select defaultValue={state?.status} onValueChange={(value => handleChange(value, "status"))}>
                                    <SelectTrigger className="w-full h-[51px]" size="sm">
                                        <SelectValue placeholder="Select Status" />
                                    </SelectTrigger>
                                    <SelectContent className="w-full">
                                        {["Active", "Deactive"].map((val: any, i: number) => {
                                            return (
                                                <SelectItem value={val} className='text-left px-2 '>
                                                    {val}
                                                </SelectItem>
                                            )
                                        })}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex lg:justify-end mt-4" >
                                <button className="btn btn-sm btn-outline btn-danger mr-2" onClick={handleCancel}>
                                    Cancel
                                </button>
                                <button className="btn btn-sm btn-outline btn-primary" onClick={handleSubmit}>
                                    Submit
                                </button>
                            </div>

                        </div>
                    </div>
                }
            />
        </>
    )
}

export default SettingLocationCountry;