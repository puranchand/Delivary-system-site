import React, { useEffect, useMemo, useState } from "react";
import { BreadcrumbTypes } from "@/components";
import Setting from "./Setting";
import { CommonTable } from "@/proway/tables/CommonTable";
import { getLocalStorage, setLocalStorage, updateOrAdd, userDataByTitle } from "@/lib/utils";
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
import { Link, useNavigate, useParams } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { ButtonByType } from "@/proway/tables/tableBtn";
import { useLanguage } from "@/i18n";
import { toAbsoluteUrl } from "@/utils";
import { Grid } from "@/proway/components/Grid";
import { ProfileUploader } from "@/partials/crud/ProfileUploader";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { handleLoading } from "@/redux/authSlice";
import { RootState } from "@/redux/store";
import clsx from "clsx";
import { handleSettingUserList } from "@/redux/usersSlice";

const routeConfig: BreadcrumbTypes = [
    {
        title: 'Settings',
        path: '/settings/users',
        active: true,
    },
    {
        title: 'Users',
        path: '/settings/users',
        active: true
    },
]

interface userDetailsType {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    password: string;
    address: string;
    role: string;
    governorate: string;
    city: string;
    country: string;
    status: string;
    TwoFA: boolean;
}

const demoUser = {
    "id": "05c6ef9i384247",
    "shipmentID": "01-256-88",
    "walletBalance": "400$",
    "totalOrders": "40",
    "countryCallingCode": "+964",
    "countryCode": "IQ",
    "otp": "123456",
    "countryID": "01-156-88",
    "orderId": "01-231-87",
    "operationID": "01-256-88",
    "planId": "01-256-88",
    "dimensions": "10 x 13 x 12",
    "CollectionID": "12-875-620",
    "CollectionRequired": "Yes",
    "orderDate": "24-10-2024",
    "ETA": "02:30",
    "EstimatedDistance": "15km",
    "typeOfVehicle": "Heavy Truck",
    "noOfItems": "5",
    "weight": "14 kg",
    "courierZone": "Cross-City",
    "from": "Erbil",
    "to": "Hillah",
    "fromAddress": "https://www.google.com/maps/place/HC48%2B4QG,+Sulaymaniyah,+Kurdistan+Region,+Iraq/@35.5560672,45.4141989,17.31z/data=!4m5!3m4!1s0x40002c0536d143b1:0x16fc478b0991a069!8m2!3d35.5553125!4d45.4169531?entry=ttu&g_ep=EgoyMDI1MDEwNy4wIKXMDSoASAFQAw%3D%3D",
    "toAddress": "https://www.google.com/maps/place/888P%2BWJM,+Baghdad,+Baghdad+Governorate,+Iraq/@33.3173375,44.3339666,17z/data=!3m1!4b1!4m5!3m4!1s0x15577f67a0a74193:0x578d37177bdf3d1e!8m2!3d33.3173375!4d44.3365469?entry=ttu&g_ep=EgoyMDI1MDEwNy4wIKXMDSoASAFQAw%3D%3D",
}

const GovernorateList: string[] = ["Iraq", "India", "US", "Erbil", "Hillah", "Dunok"];
const RoleList: string[] = ["System Administrator", "System User", "Customer"];
const StatusList: string[] = ["Active", "Deactive"];
const CountryList: string[] = ["Afghanistan", "Albania", "Algeria", "Armenia", "Iraq"];
const CityList: string[] = ["Baghdad", "Hillah", "Karbala", "Mosul"]


const SettingUserDetails = () => {
    const { settingUserList } = useSelector((state: RootState) => state.users)
    console.log(settingUserList, "settingUserList")
    const UserList: any = settingUserList?.length ? settingUserList : getLocalStorage("SettingUserList");
    const { id } = useParams()
    console.log(id, "id==>")
    const dispatch = useDispatch()
    const navigate = useNavigate();
    const selectedUser: any = (UserList?.length && id) && UserList.find((val: any) => {
        return val.id.toString() === id.toString()
    })

    const [isEdited, setIsEdited] = useState(false);
    const [userDetails, setUserDetails] = useState<any>({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        password: "",
        address: "",
        role: "",
        governorate: "",
        city: "",
        country: "",
        status: "",
        TwoFA: false,
    });

    useEffect(() => {
        if (selectedUser) {
            setUserDetails(selectedUser)
        }
    }, [])

    const handleChange = (value: any, type: string) => {
        setIsEdited(true);
        setUserDetails({
            ...userDetails,
            [type]: value
        })
    }

    const handleSubmit = () => {
        dispatch(handleLoading(true));
        let updatedList:any []
        if(id){
            updatedList = updateOrAdd(UserList, "id", { ...selectedUser , ...userDetails })
        }else{
            updatedList = updateOrAdd(UserList, "id", { ...demoUser , ...userDetails, id: (`${userDetails.id}${UserList.length + 1}`)})
        }
        
        setTimeout(() => {
           
            setLocalStorage("SettingUserList", updatedList)
            dispatch(handleSettingUserList(updatedList))
            dispatch(handleLoading(false));
        }, 1000)
        navigate(`/settings/users`);
       
        setIsEdited(false);
        

        // setTimeout(() => {
        //     dispatch(handleLoading(false));
        // }, 1000)
    }

    const handleDiscard = () => {
        // dispatch(handleLoading(true));
        setIsEdited(false);
        toast(``, {
            description: `Discard Changes!`,
            action: {
                label: 'close',
                onClick: () => console.log('close')
            },
            position: 'top-center',
            duration: 1000
        });
        setUserDetails(selectedUser)
        // setTimeout(() => {
        //     dispatch(handleLoading(false));
        // }, 500)
    }

    return (
        <Setting
            pageTitle={"Edit User"}
            breadcrumbRoutes={routeConfig}
            navRoutes={[]}
        >
            <Container>
                <div className="card card-header gap-2 border-b-0 py-3 px-5 mb-2 items-start custom-b-shadow">
                    <div className="flex gap-2.5 w-full">
                        <div className="inline-block max-w-[160px] w-full max-h-[146px] mt-4 mr-3">
                            <div className="text-lg">Avatar</div>
                            <div className="w-[95px] h-[95px] relative">
                                <span className="white-round-div relative cursor-pointer" style={{ top: "-6px", right: "-6px" }}>
                                    <img src={toAbsoluteUrl('/media/app/pencil-grey-icon.svg')} className={`h-[9px] w-auto inline-block`} alt="avatar-icon" />
                                </span>

                                <ProfileUploader />
                                <span className="white-round-div relative cursor-pointer" style={{ bottom: "-6px", right: "-6px" }}>
                                    <img src={toAbsoluteUrl('/media/app/closed-icon.svg')} className={`h-[9px] w-auto inline-block`} alt="avatar-icon" />
                                </span>
                            </div>
                            <div className="text-xss text-gray-700">Allowed file types: png, jpg, jpeg.</div>
                        </div>

                        <div className="flex flex-col gap-0.5 w-full">
                            <div className="card-body pt-1 pb-1 px-0">
                                <Grid gap='5' lgGap='5' col='1' smCol='1' mdCol='2' lgCol='2' xlCol='2'>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">First Name</div>
                                        <div className="field-value w-full">
                                            <input
                                                className="w-full bg-neutral-100 btn text-sm text-black"
                                                type="text"
                                                value={userDetails?.firstName}
                                                onChange={(e) => handleChange(e.target.value, "firstName")}
                                            />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Last Name</div>
                                        <div className="field-value w-full">
                                            <input
                                                className="w-full bg-neutral-100 btn text-sm text-black"
                                                type="text"
                                                value={userDetails?.lastName}
                                                onChange={(e) => handleChange(e.target.value, "lastName")}
                                            />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Email</div>
                                        <div className="field-value w-full">
                                            <input
                                                className="w-full bg-neutral-100 btn text-sm text-black"
                                                type="text"
                                                value={userDetails?.email}
                                                onChange={(e) => handleChange(e.target.value, "email")}
                                            />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Phone number</div>
                                        <div className="field-value w-full">
                                            <input
                                                className="w-full bg-neutral-100 btn text-sm text-black"
                                                type="text"
                                                value={userDetails?.phoneNumber}
                                                onChange={(e) => handleChange(e.target.value, "phoneNumber")}
                                            />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Password</div>
                                        <div className="field-value w-full">
                                            <label className="input">
                                                <input
                                                    className="w-full bg-neutral-100 btn text-sm text-black"
                                                    type={'password'}
                                                    placeholder="Enter Password"
                                                    autoComplete="off"
                                                    value={userDetails?.password}
                                                    onChange={(e) => handleChange(e.target.value, "password")}
                                                />
                                                <button className="btn btn-icon" >
                                                    {/* <KeenIcon icon="eye" className={clsx('text-gray-500', { hidden: true })} /> */}
                                                    <KeenIcon
                                                        icon="eye-slash"
                                                        className={clsx('text-gray-500', { hidden: false })}
                                                    />
                                                </button>
                                            </label>
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Address</div>
                                        <div className="field-value w-full">
                                            <input
                                                className="w-full bg-neutral-100 btn text-sm text-black"
                                                type="text"
                                                value={userDetails?.address}
                                                onChange={(e) => handleChange(e.target.value, "address")}
                                            />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Country </div>
                                        <Select defaultValue={userDetails.country} value={userDetails.country} onValueChange={(value => handleChange(value, "country"))}>
                                            <SelectTrigger className="w-full h-[40px] bg-neutral-100" size="sm" >
                                                <SelectValue placeholder="All" />
                                            </SelectTrigger>
                                            <SelectContent className="w-full ">
                                                {CountryList.map((item: any, i: number) => {
                                                    return (
                                                        <SelectItem key={i} value={item} className='text-left px-2'>
                                                            {item}
                                                        </SelectItem>
                                                    )
                                                })}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Governorate</div>
                                        <Select defaultValue={userDetails.governorate} value={userDetails.governorate} onValueChange={(value => handleChange(value, "governorate"))}>
                                            <SelectTrigger className="w-full h-[40px] bg-neutral-100" size="sm" >
                                                <SelectValue placeholder="All" />
                                            </SelectTrigger>
                                            <SelectContent className="w-full ">
                                                {GovernorateList.map((item: any, i: number) => {
                                                    return (
                                                        <SelectItem key={i} value={item} className='text-left px-2'>
                                                            {item}
                                                        </SelectItem>
                                                    )
                                                })}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">City </div>
                                        <Select defaultValue={userDetails.city} value={userDetails.city} onValueChange={(value => handleChange(value, "city"))}>
                                            <SelectTrigger className="w-full h-[40px] bg-neutral-100" size="sm" >
                                                <SelectValue placeholder="All" />
                                            </SelectTrigger>
                                            <SelectContent className="w-full ">
                                                {CityList.map((item: any, i: number) => {
                                                    return (
                                                        <SelectItem key={i} value={item} className='text-left px-2'>
                                                            {item}
                                                        </SelectItem>
                                                    )
                                                })}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Role</div>
                                        <Select defaultValue={userDetails.role} value={userDetails.role} onValueChange={(value => handleChange(value, "role"))}>
                                            <SelectTrigger className="w-full h-[40px] bg-neutral-100" size="sm" >
                                                <SelectValue placeholder="All" />
                                            </SelectTrigger>
                                            <SelectContent className="w-full ">
                                                {RoleList.map((item: any, i: number) => {
                                                    return (
                                                        <SelectItem key={i} value={item} className='text-left px-2'>
                                                            {item}
                                                        </SelectItem>
                                                    )
                                                })}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">2FA </div>
                                        <label className="switch switch-sm inline-block">
                                            <input name="check" type="checkbox" checked={userDetails.TwoFA} className="order-2 bg-lime-500 inline-block" onChange={(e => handleChange(e.target.checked, "TwoFA"))} />
                                        </label>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Status</div>
                                        <Select defaultValue={userDetails.status} value={userDetails.status} onValueChange={(value => handleChange(value, "status"))}>
                                            <SelectTrigger className="w-full h-[40px] bg-neutral-100" size="sm" >
                                                <SelectValue placeholder="All" />
                                            </SelectTrigger>
                                            <SelectContent className="w-full">
                                                {StatusList.map((item: any, i: number) => {
                                                    return (
                                                        <SelectItem key={i} value={item} className='text-left px-2'>
                                                            {item}
                                                        </SelectItem>
                                                    )
                                                })}
                                            </SelectContent>
                                        </Select>

                                    </div>
                                </Grid>
                                <div className="flex justify-end mt-4">
                                    <button
                                        className="btn btn-xs text-sm btn-secondary btn-outline rounded-l min-w-[90px] justify-center whitespace-nowrap mr-4"
                                        onClick={handleDiscard}
                                        disabled={!isEdited}
                                    >
                                        {"Discard"}
                                    </button>
                                    <button
                                        className="btn btn-xs text-sm btn-primary btn-outline rounded-l min-w-[90px] justify-center whitespace-nowrap"
                                        onClick={handleSubmit}
                                        disabled={!isEdited}
                                    >
                                        {"Submit"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </Setting>
    )
}

export default SettingUserDetails;