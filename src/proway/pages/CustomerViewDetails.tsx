import React from "react";
import { Container } from "@/components/container";
import { BreadcrumbTypes } from "@/components";
import Customers from "./Customers";
import CustomersData from '../data/CustomersData.json';
import { CustomersOtpTable } from "../tables/CustomersOtpTable";
import { useParams } from "react-router";
import { CustomersTable } from "../tables/CustomersTable";
import { OrderCardTypes, OrderDetailCard } from "../components/OrderDetailCard";
import { toAbsoluteUrl } from "@/utils";
import { Grid } from "../components/Grid";

// const CustomerDataList:any = CustomersData.customerList

const OrderProductType: OrderCardTypes = [
    { label: 'Operation ID', value: '27-1973-05' },
    { label: 'Order ID', value: '545-866-888' },
    { label: 'Collection Required', value: 'Yes' },
    { label: 'Order Status', value: 'Placed' },
    { label: 'Courier Zone', value: 'In-City' },
    { label: 'Date', value: '24-10-2024 14:15:00' },
    { label: 'Signature Required:', value: 'Yes' },
    { label: '2FA', value: 'No' },
];

const CustomerViewDetails = () => {
    const { id } = useParams();

    const routeConfig: BreadcrumbTypes = [
        {
            title: 'Customer',
            path: '/customers/customer-list',
            active: false,
        },
        {
            title: 'View Customer',
            path: `/customers/${id}/customer-details`,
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
                                <span className="white-round-div relative cursor-pointer" style={{top: "-6px", right: "-6px"}}>
                                    <img src={toAbsoluteUrl('/media/app/pencil-grey-icon.svg')} className={`h-[9px] w-auto inline-block`} alt="avatar-icon" />
                                </span>

                                <img src={toAbsoluteUrl('/media/avatars/300-2.png')} className={`h-[95px] w-auto inline-block`} alt="avatar-icon" />
                                <span className="white-round-div relative cursor-pointer"  style={{bottom: "-6px", right: "-6px"}}>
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
                                            <input className="w-full bg-slate-200 btn text-sm text-black" disabled type="text" value={"Max"} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Last Name</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black" disabled type="text" value={"Smith"} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Email</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black" disabled type="text" value={"max@gmail.com"} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Phone number</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black" disabled type="text" value={"9988776655"} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Wallet Balance</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black" disabled type="text" value={"400$"} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Address</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black" disabled type="text" value={"888P+WJM, Baghdad, Baghdad Governorate, Iraq"} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Country </div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black" disabled type="text" value={"Iraq"} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Governorate</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black" disabled type="text" value={"Iraq"} />
                                        </div>
                                    </div>

                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">City </div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black" disabled type="text" value={"Baghdad"} />
                                        </div>
                                    </div>
                                    <div className="field-div">
                                        <div className="field-label text-sm px-2">Status</div>
                                        <div className="field-value w-full">
                                            <input className="w-full bg-slate-200 btn text-sm text-black" disabled type="text" value={"Active"} />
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