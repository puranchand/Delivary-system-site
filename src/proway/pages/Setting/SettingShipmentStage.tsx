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

const stagesList: any = [
    {
        icon: toAbsoluteUrl('/media/app/shipment-icon/stage-pre-shipment.svg'),
        title: 'Pre Shipment',
        description: 'count 4',
        checked: true
    },
    {
        icon: toAbsoluteUrl('/media/app/shipment-icon/stage-in-transit.svg'),
        title: 'In-Transit',
        description: 'count 6',
        checked: false
    },
    {
        icon: toAbsoluteUrl('/media/app/shipment-icon/stage-delivery.svg'),
        title: 'Delivery',
        description: 'count 2',
        checked: true
    },
    {
        icon: toAbsoluteUrl('/media/app/shipment-icon/stage-post-delivery.svg'),
        title: 'Post Delivery',
        description: 'count 2',
        checked: false
    }
];

const actionList: any = [
    {
        icon: toAbsoluteUrl('/media/app/shipment-icon/recept-icon.svg'),
        title: 'Receipt',
        checked: true
    },
    {
        icon: toAbsoluteUrl('/media/app/shipment-icon/create-label.svg'),
        title: 'Create Label',
        checked: false
    },
    {
        icon: toAbsoluteUrl('/media/app/opration-icon/pause-action.svg'),
        title: 'Put On Hold',
        checked: true
    },
    {
        icon: toAbsoluteUrl('/media/app/opration-icon/close-action.svg'),
        title: 'Cancel',
        checked: false
    }
];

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

const SettingShipmentStage = () => {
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
            <div key={index} className="rounded-xl border p-4 flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-3.5">
                    <div className="flix justify-center items-center card rounded-md w-[42px] h-[42px]">
                        <img src={item.icon} className="h-[22px] w-auto inline-block px-1" alt='view-details' />
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="flex items-center gap-1.5 leading-none font-medium text-sm text-gray-900">
                            {item.title}
                        </span>
                        <span className="text-2sm text-gray-700">{item.description}</span>
                    </div>
                </div>

                <div className="switch switch-sm">
                    <ArrowRight className="h-[16px] w-auto" />
                </div>
            </div>
        );
    };

    const renderActionItem = (item: any, index: number) => {
        return (
            <div key={index} className="rounded-xl border p-4 flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-3.5">
                    <div className="flix justify-center items-center card rounded-md w-[42px] h-[42px]">
                        <img src={item.icon} className="h-[22px] w-auto inline-block px-1" alt='view-details' />
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="flex items-center gap-1.5 leading-none font-medium text-sm text-gray-900">
                            {item.title}
                        </span>
                    </div>
                </div>

                <div className="switch switch-sm">
                    <button className="rounded btn btn-sm btn-outline btn-primary no-hover p-0" >
                        <img src={"/media/app/blue-pencil.svg"} className="h-[14px] w-[32px] inline-block" alt='view-details' />
                    </button>
                    <button className="rounded btn btn-sm btn-outline btn-danger ml-2  no-hover p-0">
                        <img src={"/media/app/red-delete-icon.svg"} className="h-[14px] w-[32px] inline-block" alt='view-details' />
                    </button>
                    <input
                        defaultChecked={item.checked}
                        name="param"
                        type="checkbox"
                        value={index}
                        readOnly
                    />
                </div>
            </div>
        );
    };

    const renderShipmentStages = () => {
        return (
            <div className="card-body grid grid-cols-1 lg:grid-cols-1 gap-5 py-5 lg:py-7.5">
                {stagesList.map((item: any, index: number) => {
                    return renderCardItem(item, index);
                })}
            </div>
        )
    }

    const renderShipmentAction = () => {
        return (
            <div className="card-body grid grid-cols-1 lg:grid-cols-1 gap-5 py-5 lg:py-7.5">
                {actionList.map((item: any, index: number) => {
                    return renderActionItem(item, index);
                })}
                <button
                    className="min-h-16 btn btn-xs text-sm btn-primary btn-outline rounded-l min-w-[90px] justify-center whitespace-nowrap w-full"
                    style={{fontSize: "30px"}}
                >
                    {"+"}
                </button>
            </div>
        )
    }

    return (
        <Setting
            pageTitle={"My Profile"}
            breadcrumbRoutes={routeConfig}
            navRoutes={[]}
            upperContent={
                <>
                    <div className="card-header pt-0 flex-wrap gap-2 px-0 border-b-0">
                        <h3 className="card-title font-medium text-2xl leading-4">
                            <div className="mb-6">{"Shipment Stages"}</div>
                            <div className="flex flex-wrap gap-2 lg:gap-5 justify-between w-full">
                                <div className="flex">
                                    <label className="input input-sm">
                                        <KeenIcon icon="magnifier" />
                                        <input
                                            type="text"
                                            placeholder="Search"
                                        // value={searchInput}
                                        // onChange={(e) => handleSearchTable(e)}
                                        />
                                    </label>
                                </div>
                            </div>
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
                                <Grid gap='5' lgGap='5' col='1' smCol='1' mdCol='1' lgCol='2' xlCol='2'>
                                    <div className="">
                                        {renderShipmentStages()}
                                    </div>
                                    <div className="">
                                        {renderShipmentAction()}

                                    </div>
                                </Grid>
                                {/* <div className="flex justify-end mt-4">
                                    <button
                                        className="btn btn-xs text-sm btn-secondary btn-outline rounded-l min-w-[90px] justify-center whitespace-nowrap mr-4"
                                    >
                                        {"Discard"}
                                    </button>
                                   
                                </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </Setting>
    )
}

export default SettingShipmentStage;