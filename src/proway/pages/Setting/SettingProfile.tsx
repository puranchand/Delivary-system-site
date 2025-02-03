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
import { Link, useParams } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { ButtonByType } from "@/proway/tables/tableBtn";
import { useLanguage } from "@/i18n";
import { toAbsoluteUrl } from "@/utils";
import { Grid } from "@/proway/components/Grid";
import { ProfileUploader } from "@/partials/crud/ProfileUploader";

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

const UserList: any = userDataByTitle(SettingUserData, "users")

const SettingProfile = () => {
    const { id } = useParams()
    const selectedUser: any = UserList.find((data: any) => data.id === id)
    console.log(selectedUser, "selectedUser--->")
    const [userDetails, setUserDetails] = useState({
        firstName: "Max",
        lastName: "Smith",
        email: "max@gmail.com",
        phoneNumber: "9988776655",
        password: "8u8u789pp",
        address: "888P+WJM, Baghdad, Baghdad Governorate, Iraq",
        walletBalance: "200$",
        city: "Baghdad",

    });
    useEffect(() => {
        if (selectedUser) {
            setUserDetails(selectedUser)
        }
    }, [])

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
                            {/* <ProfileUploader /> */}
                            <div className="text-lg">Avatar</div>
                            <div className="w-[95px] h-[95px] relative">
                                <span className="white-round-div relative cursor-pointer" style={{ top: "-6px", right: "-6px" }}>
                                    <img src={toAbsoluteUrl('/media/app/pencil-grey-icon.svg')} className={`h-[9px] w-auto inline-block`} alt="avatar-icon" />
                                </span>

                                {/* <img src={toAbsoluteUrl('/media/avatars/300-2.png')} className={`h-[95px] w-auto inline-block`} alt="avatar-icon" /> */}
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
                                            <input className="w-full bg-slate-200 btn text-sm text-black" type="text" value={userDetails?.firstName} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Last Name</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black" type="text" value={userDetails?.lastName} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Email</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black" type="text" value={userDetails?.email} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Phone number</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black" type="text" value={userDetails?.phoneNumber} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Password</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black" type="password" value={userDetails?.password} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Address</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black" type="text" value={userDetails?.address} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Wallet Balance</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black" type="text" value={userDetails?.walletBalance} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Address</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black" type="text" value={"888P+WJM, Baghdad, Baghdad Governorate, Iraq"} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Country </div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black" type="text" value={"Iraq"} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Governorate</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black" type="text" value={"Iraq"} />
                                        </div>
                                    </div>

                                    <div className="field-div">
                                        {/* <div className="field-label text-sm px-2">City </div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black"  type="text" value={userDetails?.city} />
                                        </div> */}
                                        <div className="field-label text-sm px-2">2FA </div>
                                        <label className="switch switch-sm">
                                            <input name="check" type="checkbox" value="1" className="order-2" readOnly />
                                            {/* <span className="switch-label order-1">Active Users</span> */}
                                        </label>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Status</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black" type="text" value={"Active"} />
                                        </div>
                                    </div>
                                </Grid>
                                <div className="flex justify-end mt-4">
                                    <button
                                        className="btn btn-xs text-sm btn-secondary btn-outline rounded-l min-w-[90px] justify-center whitespace-nowrap mr-4"
                                    >
                                        {"Discard"}
                                    </button>
                                    <button
                                        className="btn btn-xs text-sm btn-primary btn-outline rounded-l min-w-[90px] justify-center whitespace-nowrap"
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