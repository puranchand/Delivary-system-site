import React, { useEffect, useMemo, useState } from "react";
import { BreadcrumbTypes } from "@/components";
import Setting from "./Setting";
import { CommonTable } from "@/proway/tables/CommonTable";
import { userDataByTitle } from "@/lib/utils";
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
import { Link, useParams } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { ButtonByType } from "@/proway/tables/tableBtn";
import { useLanguage } from "@/i18n";
import { toAbsoluteUrl } from "@/utils";
import { Grid } from "@/proway/components/Grid";
import { ProfileUploader } from "@/partials/crud/ProfileUploader";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { handleLoading } from "@/redux/authSlice";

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
    firstName: "Max",
    lastName: "Smith",
    email: "demo@keenthemes.com",
    phoneNumber: "9988776655",
    password: "8u8u789pp",
    address: "888P+WJM, Baghdad, Baghdad Governorate, Iraq",
    governorate: "Iraq",
    city: "Baghdad",
    role: "System Administrator",
    country: "Iraq",
    status: "Active",
    TwoFA: false,
}

const GovernorateList: string[] = ["Iraq", "India", "US"];
const RoleList: string[] = ["System Administrator", "System Developer", "Customer"];
const StatusList: string[] = ["Active", "Deactive"];
const CountryList: string[] = ["Afghanistan", "Albania", "Algeria", "Armenia", "Iraq"];
const CityList:string[] = ["Baghdad", "Hillah", "Karbala", "Mosul"];

const SettingProfile = () => {
    const { id } = useParams()
    const dispatch = useDispatch()
    const userProfileData: any = localStorage.getItem("UserDetails");
    const profileData: userDetailsType = userProfileData && JSON.parse(userProfileData);
    const [isEdited, setIsEdited] = useState(false);

    const [userDetails, setUserDetails] = useState<userDetailsType>({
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
        if (profileData) {
            setUserDetails(profileData)
        } else {
            setUserDetails(demoUser)
        }
    }, [])

    const handleChange = (value: any, type: string) => {
        console.log(value, type, "900-90909090")
        setIsEdited(true);
        setUserDetails({
            ...userDetails,
            [type]: value
        })
    }

    const handleSubmit = () => {
        toast(``, {
            description: `Profile updated successfully!`,
            action: {
                label: 'close',
                onClick: () => console.log('close')
            },
            position: 'top-center',
            duration: 1000
        });
        // dispatch(handleLoading(true));
        setIsEdited(false);
        localStorage.setItem("UserDetails", JSON.stringify(userDetails));
        // setTimeout(() => {
        //     dispatch(handleLoading(false));
        // }, 1000)
    }

    const handleDiscard = () => {
        // dispatch(handleLoading(true));
        setIsEdited(false);
        toast(``, {
            description: `Discard updated!`,
            action: {
                label: 'close',
                onClick: () => console.log('close')
            },
            position: 'top-center',
            duration: 1000
        });
        setUserDetails(profileData)
        // setTimeout(() => {
        //     dispatch(handleLoading(false));
        // }, 500)
    }

    return (
        <Setting
            pageTitle={"My Profile"}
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
                                            <input
                                                className="w-full bg-neutral-100 btn text-sm text-black"
                                                type="password"
                                                value={userDetails?.password}
                                                onChange={(e) => handleChange(e.target.value, "password")}
                                            />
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
                                        disabled={isEdited}
                                    >
                                        {"Discard"}
                                    </button>
                                    <button
                                        className="btn btn-xs text-sm btn-primary btn-outline rounded-l min-w-[90px] justify-center whitespace-nowrap"
                                        onClick={handleSubmit}
                                        disabled={isEdited}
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

export default SettingProfile;