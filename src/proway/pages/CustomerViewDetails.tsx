import React, { useEffect, useState } from "react";
import { Container } from "@/components/container";
import { BreadcrumbTypes } from "@/components";
import Customers from "./Customers";
import { useParams } from "react-router";
import { toAbsoluteUrl } from "@/utils";
import { Grid } from "../components/Grid";
import { ProfileUploader } from "@/partials/crud/ProfileUploader";
import { getLocalStorage } from "@/lib/utils";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { handleOrderUserList } from "@/redux/usersSlice";

const CustomerViewDetails = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const [userDetails, setUserDetails] = useState<any>({
        firstName: "Max",
        lastName: "Smith",
        email: "max@gmail.com",
        phoneNumber: "9988776655",
        password: "",
        address: "",
        role: "",
        governorate: "",
        city: "",
        country: "",
        status: "",
        TwoFA: false,
    });

    const UserdataList: any = getLocalStorage("orderUserList");

    const { orderUserList } = useSelector((state: RootState) => state.users)
    const userData = orderUserList.length ? orderUserList : UserdataList;

    console.log(userData, "userData==>")
    const getUserData = () => {
        if (!orderUserList?.length) {
            dispatch(handleOrderUserList(UserdataList))
        }
    }

    const getUserDetails = () => {
        if (userData?.length && id) {
            const details: any = userData.find((item: any) => item.id === id)
            setUserDetails(details)
        }
    }

    useEffect(() => {
        getUserData();
        getUserDetails();
    }, [])

    const routeConfig: BreadcrumbTypes = [
        {
            title: 'Customer',
            path: '/customers/customer-list',
            active: false,
        },
        {
            title: 'View Customer',
            path: `/customers/customer-list/${id}/customer-details`,
            active: true
        },
    ]

    return (
        <Customers
            pageTitle={"View Customer"}
            totalCount={100}
            breadcrumbRoutes={routeConfig}
            navRoutes={[]}
        >
            <Container>
                <div className="card card-header gap-2 border-b-0 py-3 px-5 mb-2 items-start custom-b-shadow">
                    <div className="flex gap-2.5 w-full">
                        <div className="inline-block max-w-[160px] w-full max-h-[146px] mt-4 mr-3">
                            <div className="text-lg">Avatar</div>
                            <div className="w-[95px] h-[95px] relative">
                                <ProfileUploader />
                            </div>
                            <div className="text-xss text-gray-700">Allowed file types: png, jpg, jpeg.</div>
                        </div>

                        <div className="flex flex-col gap-0.5 w-full">
                            <div className="card-body pt-1 pb-1 px-0">
                                <Grid gap='5' lgGap='5' col='1' smCol='1' mdCol='2' lgCol='2' xlCol='2'>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">First Name</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-neutral-100 btn text-sm text-black" disabled type="text" value={userDetails?.firstName} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Last Name</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-neutral-100 btn text-sm text-black" disabled type="text" value={userDetails.lastName} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Email</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-neutral-100 btn text-sm text-black" disabled type="text" value={userDetails.email} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Phone number</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-neutral-100 btn text-sm text-black" disabled type="text" value={userDetails.phoneNumber} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Wallet Balance</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-neutral-100 btn text-sm text-black" disabled type="text" value={"400$"} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Address</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-neutral-100 btn text-sm text-black" disabled type="text" value={"888P+WJM, Baghdad, Baghdad Governorate, Iraq"} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Country </div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-neutral-100 btn text-sm text-black" disabled type="text" value={"Iraq"} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Governorate</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-neutral-100 btn text-sm text-black" disabled type="text" value={"Iraq"} />
                                        </div>
                                    </div>

                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">City </div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-neutral-100 btn text-sm text-black" disabled type="text" value={"Baghdad"} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Status</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-neutral-100 btn text-sm text-black" disabled type="text" value={userDetails.status} />
                                        </div>
                                    </div>
                                </Grid>
                                <div className="flex justify-end mt-4">
                                    <button
                                        className="btn btn-xs text-sm btn-danger btn-outline rounded-l min-w-[90px] justify-center whitespace-nowrap"
                                    >
                                        {"Cancel"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </Customers>
    )
}

export default CustomerViewDetails;