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
import { Backup } from "@/pages/account/security/backup-and-recovery";
import { PermissionsToggle } from "@/pages/account/members/permissions-toggle";
import { Channels } from "@/pages/account/notifications";
import { CommonHexagonBadge } from "@/partials/common";
import { ArrowRight } from "lucide-react";
import { GridCol } from "@/proway/components/Grid/MuiGrid";
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ModalComponent } from "@/proway/components/ModalComponent";

const stagesList: any = [
    {
        icon: toAbsoluteUrl('/media/app/shipment-icon/stage-pre-shipment.svg'),
        title: 'Pre Shipment',
        description: 'count 4',
        checked: true
    },
    // {
    //     icon: toAbsoluteUrl('/media/app/shipment-icon/stage-in-transit.svg'),
    //     title: 'In-Transit',
    //     description: 'count 6',
    //     checked: false
    // },
    // {
    //     icon: toAbsoluteUrl('/media/app/shipment-icon/stage-delivery.svg'),
    //     title: 'Delivery',
    //     description: 'count 2',
    //     checked: true
    // },
    // {
    //     icon: toAbsoluteUrl('/media/app/shipment-icon/stage-post-delivery.svg'),
    //     title: 'Post Delivery',
    //     description: 'count 2',
    //     checked: false
    // }
];

// const actionList: any = [
//     {
//         icon: toAbsoluteUrl('/media/app/shipment-icon/recept-icon.svg'),
//         title: 'Receipt',
//         checked: true
//     },
//     {
//         icon: toAbsoluteUrl('/media/app/shipment-icon/create-label.svg'),
//         title: 'Create Label',
//         checked: false
//     },
//     {
//         icon: toAbsoluteUrl('/media/app/opration-icon/pause-action.svg'),
//         title: 'Put On Hold',
//         checked: true
//     },
//     {
//         icon: toAbsoluteUrl('/media/app/opration-icon/close-action.svg'),
//         title: 'Cancel',
//         checked: false
//     }
// ];

const routeConfig: BreadcrumbTypes = [
    {
        title: 'Settings',
        path: '/settings/users',
        active: true,
    },
    {
        title: 'Shipment Stages',
        path: '/settings/shipment-stages',
        active: true
    },
]

const UserList: any = userDataByTitle(SettingUserData, "users")

const SettingAutomationRules = () => {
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

    const renderCardItem = (item: any, index: number) => {
        return (
            <div key={index} className="rounded-xl border p-4  gap-2.5 mb-4">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3.5">
                        <Checkbox
                            //   checked={row.getIsSelected()}
                            onCheckedChange={(value) => console.log(value)}
                            aria-label="Select row"
                            className="align-[inherit]"
                        />
                    </div>

                    <div className="switch switch-sm">
                        <button className="rounded btn btn-sm btn-outline btn-primary no-hover p-0" >
                            <img src={"/media/app/blue-pencil.svg"} className="h-[14px] w-[32px] inline-block" alt='view-details' />
                        </button>
                        <button className="rounded btn btn-sm btn-outline btn-danger ml-2  no-hover p-0">
                            <img src={"/media/app/red-delete-icon.svg"} className="h-[14px] w-[32px] inline-block" alt='view-details' />
                        </button>
                    </div>
                </div>
                <div>
                    <div className="flex">
                        <div className="mr-4">Rules: </div>
                        <Select defaultValue="">
                            <SelectTrigger className="w-40" size="sm">
                                <SelectValue placeholder="All" />
                            </SelectTrigger>
                            <SelectContent className="w-40">
                                <SelectItem value="1" className='text-left px-2'>
                                    1
                                </SelectItem>
                                <SelectItem value="2" className='text-left px-2'>
                                    2
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <Separator className="my-4" />
                    <div className="">
                        <div className="mr-4">Tiles </div>
                        <label className="input input-sm w-full">
                            <input
                                type="text"
                                placeholder="Search"
                            // value={searchInput}
                            // onChange={(e) => handleSearchTable(e)}
                            />
                        </label>
                    </div>
                    <div className="flex mt-4">
                        <div className="flex">
                            <div className="mr-4">Apply when: </div>
                            <Select defaultValue="">
                                <SelectTrigger className="w-40" size="sm">
                                    <SelectValue placeholder="All" />
                                </SelectTrigger>
                                <SelectContent className="w-40">
                                    <SelectItem value="1" className='text-left px-2'>
                                        1
                                    </SelectItem>
                                    <SelectItem value="2" className='text-left px-2'>
                                        2
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                            <div className="ml-2"> Title(s) are true </div>
                        </div>

                    </div>
                    <div className="flex mt-4">
                        <div className="flex items-center gap-3.5">
                            <Checkbox
                                //   checked={row.getIsSelected()}
                                onCheckedChange={(value) => console.log(value)}
                                aria-label="Select row"
                                className="align-[inherit]"
                            />
                            <Select defaultValue="">
                                <SelectTrigger className="w-40" size="sm">
                                    <SelectValue placeholder="All" />
                                </SelectTrigger>
                                <SelectContent className="w-40">
                                    <SelectItem value="1" className='text-left px-2'>
                                        1
                                    </SelectItem>
                                    <SelectItem value="2" className='text-left px-2'>
                                        2
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                            <Select defaultValue="">
                                <SelectTrigger className="w-40" size="sm">
                                    <SelectValue placeholder="All" />
                                </SelectTrigger>
                                <SelectContent className="w-40">
                                    <SelectItem value="1" className='text-left px-2'>
                                        1
                                    </SelectItem>
                                    <SelectItem value="2" className='text-left px-2'>
                                        2
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                            <Select defaultValue="">
                                <SelectTrigger className="w-40" size="sm">
                                    <SelectValue placeholder="All" />
                                </SelectTrigger>
                                <SelectContent className="w-40">
                                    <SelectItem value="1" className='text-left px-2'>
                                        1
                                    </SelectItem>
                                    <SelectItem value="2" className='text-left px-2'>
                                        2
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                            <div className="switch switch-sm">
                                <button className="rounded btn btn-sm btn-outline btn-primary no-hover p-0" >
                                    <img src={"/media/app/blue-pencil.svg"} className="h-[14px] w-[32px] inline-block" alt='view-details' />
                                </button>
                                <button className="rounded btn btn-sm btn-outline btn-danger ml-2  no-hover p-0">
                                    <img src={"/media/app/red-delete-icon.svg"} className="h-[14px] w-[32px] inline-block" alt='view-details' />
                                </button>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        );
    };

    const renderCard = () => {
        return (
            <div className="card-body ">
                {stagesList.map((item: any, index: number) => {
                    return renderCardItem(item, index);
                })}
            </div>
        )
    }

    return (
        <>
            <Setting
                pageTitle={"Automation Rules"}
                breadcrumbRoutes={routeConfig}
                navRoutes={[]}
                upperContent={
                    <>
                        <div className="card-header pt-0 flex-wrap gap-2 px-0 border-b-0">
                            <h3 className="card-title font-medium text-2xl leading-4 w-full">
                                <div className="mb-6">{"Automation Rules"}</div>
                                <Grid gap='5' lgGap='5' col='1' smCol='1' mdCol='1' lgCol='2' xlCol='2' className="justify-between w-full">
                                    <div className="flex">
                                        <label className="input input-sm max-w-[251px]">
                                            <KeenIcon icon="magnifier" />
                                            <input
                                                type="text"
                                                placeholder="Search"
                                            // value={searchInput}
                                            // onChange={(e) => handleSearchTable(e)}
                                            />
                                        </label>
                                    </div>
                                    <div className="flex lg:justify-end">
                                        <button
                                            className="min-h-[32px] btn btn-xs text-sm btn-primary btn-outline rounded-l w-auto justify-center whitespace-nowrap mr-2"
                                            // onClick={() => setIsOpen(!isOpen)}
                                        >
                                            {"Add New Rule"}
                                        </button>
                                        <button
                                            className="min-h-[32px] btn btn-xs text-sm btn-success btn-outline rounded-l  justify-center whitespace-nowrap"
                                        >
                                            {"Save Changes"}
                                        </button>
                                    </div>
                                </Grid>
                            </h3>
                        </div>
                    </>
                }
            >
                <Container>
                    <div className="card card-header gap-2 border-b-0 py-3 px-5 mb-2 items-start custom-b-shadow">
                        <div className="flex gap-2.5 w-full">
                            <div className="flex flex-col gap-0.5 w-full">
                                <div className="card-body pt-1 pb-1 px-0">
                                    <div className="">
                                        {renderCard()}
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </Setting>
        </>
    )
}

export default SettingAutomationRules;