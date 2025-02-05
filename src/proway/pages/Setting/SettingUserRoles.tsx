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
import { Link, useParams } from "react-router-dom";
import { Grid } from "@/proway/components/Grid";
import GridRow, { GridCol } from "@/proway/components/Grid/MuiGrid";
import { IImportItem } from "@/pages/account/members/import-members/blocks";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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
const roleAction = userDataByTitle(SettingUserData, "roleAction")
const roleAllowAction = userDataByTitle(SettingUserData, "roleAllowAction")

const SettingUserDetails = () => {
    const { id } = useParams()
    const selectedUser: any = UserList.find((data: any) => data.id === id)
    const [userDetails, setUserDetails] = useState({
        name: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        password: "",
        address: "",
        walletBalance: "",
        city: "",
    });
    useEffect(() => {
        if (selectedUser) {
            setUserDetails(selectedUser)
        }
    }, [])


    const renderItem = (option: any, index: number, title: string = "", labelClass = "") => {
        return (
            <div key={index} className="flex flex-col gap-2.5">
                <label className="checkbox-group">
                    <input
                        type="checkbox"
                        className="checkbox checkbox-sm"
                        defaultChecked={option.checked === "true" ? true : false}
                        name="option"
                        value={option.label}
                        readOnly
                    />
                    <span className={`checkbox-label font-medium ${labelClass} ${title ? 'font-bold text-gray-800' : 'font-normal text-gray-500'}`}>{option.label}</span>
                </label>
                <p className="form-info leading-5 text-gray-800 font-normal">{option.description}</p>
            </div>
        );
    };

    const renderContent = () => {
        return (
            <div className="gap-0 border-b-0 py-5 px-0 mb-2 items-start">
                <div className="flex gap-2.5 w-full ">
                    <div className="flex flex-col gap-0.5 w-full">
                        <div className="pt-1 pb-1 px-0">
                            <Grid gap='4' lgGap='4' col='1' smCol='1' mdCol='2' lgCol='2' xlCol='2'>
                                <div className="field-div w-full h-full">
                                    <div className="w-full">
                                        <Toolbar label="Actions" btnClass="btn btn-sm btn-outline btn-primary min-w-[100px] justify-center" btnLabel="Add" />
                                    </div>
                                    <div className="card-body grid gap-1 py-5 lg:py-7.5 mt-5 custom-b-shadow">
                                        {roleAction?.length && roleAction.map((row: any, rowIndex: number) => (
                                            <div key={rowIndex} className={`w-100 d-flex`}>
                                                {renderItem(row, rowIndex, "bold", "ml-0")}
                                                {row?.data?.length && row?.data?.map((item: any, colIndex: number) => (
                                                    <div key={colIndex} className="w-100 d-flex">
                                                        {renderItem(item, rowIndex, "", "ml-4")}
                                                        {item?.data?.length && item?.data?.map((itemChil: any, itemIndex: number) => (
                                                            <div key={itemIndex} className="w-100 d-flex">
                                                                {renderItem(itemChil, itemIndex, "", "ml-8")}
                                                                {itemChil?.data?.length && itemChil?.data?.map((itemAction: any, actionIndex: number) => (
                                                                    <div key={actionIndex} className="w-100 d-flex">
                                                                        {renderItem(itemAction, actionIndex, "", "ml-12")}
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        ))}
                                                    </div>
                                                ))}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="field-div w-full h-full">
                                    <div className="w-full">
                                        <Toolbar label="Allowed Actions" btnClass="btn btn-sm btn-outline btn-danger min-w-[100px] justify-center" btnLabel="Remove" />
                                    </div>
                                    <div className="card-body grid gap-1 py-5 lg:py-7.5 mt-5 custom-b-shadow">
                                        {roleAllowAction?.length && roleAllowAction.map((row: any, rowIndex: number) => (
                                            <div key={rowIndex} className={`w-100 d-flex`}>
                                                {renderItem(row, rowIndex, "bold", "ml-0")}
                                                {row?.data?.length && row?.data?.map((item: any, colIndex: number) => (
                                                    <div key={colIndex} className="w-100 d-flex">
                                                        {renderItem(item, rowIndex, "", "ml-4")}
                                                        {item?.data?.length && item?.data?.map((itemChil: any, itemIndex: number) => (
                                                            <div key={itemIndex} className="w-100 d-flex">
                                                                {renderItem(itemChil, itemIndex, "", "ml-8")}
                                                                {itemChil?.data?.length && itemChil?.data?.map((itemAction: any, actionIndex: number) => (
                                                                    <div key={actionIndex} className="w-100 d-flex">
                                                                        {renderItem(itemAction, actionIndex, "", "ml-12")}
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        ))}
                                                    </div>
                                                ))}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </Grid>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    const Toolbar = ({ label = "Actions", btnClass = "", btnLabel = "Submit" }) => {

        return (
            <div className="card-header flex-wrap gap-2 border-b-0 px-0">
                {/* <h3 className="card-title font-medium text-sm">Showing 20 of 68 users</h3> */}

                <div className="flex flex-wrap gap-2 lg:gap-5 justify-between w-full">
                    <div className="flex">
                        <label className="text-slate-700 font-medium">
                            {label}
                            {/* <KeenIcon icon="magnifier" />
                            <input
                                type="text"
                                placeholder="Search"
                            /> */}
                        </label>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                        <Select defaultValue="">
                            <SelectTrigger className="w-40" size="sm">
                                <SelectValue placeholder="Select Action" />
                            </SelectTrigger>
                            <SelectContent className="w-40">
                                <SelectItem value="Accept" className='text-left'>
                                    <img
                                        src={"/media/app/opration-icon/check-mark-action.svg"}
                                        className='h-[18] w-auto inline-block mr-2'
                                        alt="check-mark"
                                    />
                                    Accept
                                </SelectItem>
                                <SelectItem value="older">
                                    <img
                                        src={"/media/app/opration-icon/pause-action.svg"}
                                        className='h-[18] w-auto inline-block mr-2'
                                        alt="check-mark"
                                    />
                                    Put On Hold
                                </SelectItem>
                                <SelectItem value="oldest">
                                    <img
                                        src={"/media/app/opration-icon/close-action.svg"}
                                        className='h-[18] w-auto inline-block mr-2'
                                        alt="check-mark"
                                    />
                                    Cancel
                                </SelectItem>
                            </SelectContent>
                        </Select>

                        <button className={btnClass ? btnClass : "btn btn-sm btn-outline btn-primary"}>
                            {btnLabel}
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <Setting
            pageTitle={"Edit User"}
            breadcrumbRoutes={routeConfig}
            navRoutes={[]}
            upperContent={
                <>
                    <GridRow className="mb-4">
                        <GridCol xl={5} lg={5} md={5} sm={12}>
                            <div className="field-div w-full">
                                <div className="field-label text-sm px-2">Name:</div>
                                <div className="field-value w-full">
                                    <input className="w-full bg-neutral-100 btn text-sm text-black lg:w-11/12" type="text" />
                                </div>
                            </div>
                        </GridCol>
                        <GridCol xl={5} lg={5} md={5} sm={12}>
                            <div className="field-div w-full">
                                <div className="field-label text-sm px-2">Description:</div>
                                <div className="field-value w-full">
                                    <input className="w-full bg-neutral-100 btn text-sm text-black lg:w-11/12	" type="text" />
                                </div>
                            </div>
                        </GridCol>
                        <GridCol xl={2} lg={2} md={2} sm={12} className="flex justify-end align items-end">
                            <button
                                className="btn btn-xs text-sm btn-primary btn-outline rounded-l min-w-[100px] h-[40px]  justify-center whitespace-nowrap mt-4"
                            >
                                {"Save"}
                            </button>
                        </GridCol>
                    </GridRow>
                </>
            }
        >
            <Container>
                {renderContent()}
            </Container>
        </Setting>
    )
}

export default SettingUserDetails;