// import React from "react";
// import { Container } from "@/components/container";
import { BreadcrumbTypes, Drawer } from "@/components";
import { Textarea } from "@/components/ui/textarea";
import { useResponsive } from "@/hooks";
import { About } from "@/pages/public-profile/profiles/default";
import FromToGMap, { MapCenterLocationType, MapLocationType } from "@/proway/components/FromToGMap";
import { Grid } from "@/proway/components/Grid";
import ImageSlider from "@/proway/components/ImageSlider";
import { ModalComponent } from "@/proway/components/ModalComponent";
import { OrderCardTypes, OrderDetailCard } from "@/proway/components/OrderDetailCard";
import OrderDetailWrapper from "@/proway/components/OrderDetailWrapper";
import SmallCard from "@/proway/components/SmallCard";
import { toAbsoluteUrl } from "@/utils";
import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ITableData } from "../Setting/interface";
import { getLocalStorage, setLocalStorage } from "@/lib/utils";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { handleOrderUserList } from "@/redux/usersSlice";
import { ButtonByType } from "@/proway/tables/tableBtn";
import { toast } from "sonner";
import { ButtonVarient } from "@/components/ui/theme-button";

interface AddressType {
    fromAddress: string;
    toAddress: string;
}

const userAddress: AddressType = {
    fromAddress: "https://www.google.com/maps/place/HC48%2B4QG,+Sulaymaniyah,+Kurdistan+Region,+Iraq/@35.5560672,45.4141989,17.31z/data=!4m5!3m4!1s0x40002c0536d143b1:0x16fc478b0991a069!8m2!3d35.5553125!4d45.4169531?entry=ttu&g_ep=EgoyMDI1MDEwNy4wIKXMDSoASAFQAw%3D%3D",
    toAddress: "https://www.google.com/maps/place/888P%2BWJM,+Baghdad,+Baghdad+Governorate,+Iraq/@33.3173375,44.3339666,17z/data=!3m1!4b1!4m5!3m4!1s0x15577f67a0a74193:0x578d37177bdf3d1e!8m2!3d33.3173375!4d44.3365469?entry=ttu&g_ep=EgoyMDI1MDEwNy4wIKXMDSoASAFQAw%3D%3D",
}


interface INavbarMenuItem {
    title: string;
    path: string;
}

interface INavbarMenuItems extends Array<INavbarMenuItem> { }

const OperationOrderDetail = (props: any) => {
    const { parentPath = "/flash-route" } = props;
    const dispatch = useDispatch();
    const { id } = useParams();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false)
    const [open, setOpen] = useState(false)
    const [userDetails, setUserDetails] = useState({});
    const UserdataList:any = getLocalStorage("orderUserList");
   
    const { orderUserList } = useSelector((state: RootState) => state.users)
    const userData = orderUserList.length ? orderUserList : UserdataList;
   

    const getUserData = () => {
        if (!orderUserList?.length) {
            dispatch(handleOrderUserList(UserdataList))
        }
    }

    const getUserDetails = () => {
        if(userData?.length && id){
            const details:any = userData.find((item:any) => item.id === id)
            setUserDetails(details)
        }
    }

    useEffect(() => {
        getUserData();
        getUserDetails();
    }, [])

    const [drawerTitle, setDrawerTitle] = useState("");

    const toggleDrawer = (value: boolean, title: string = "") => {
        setOpen(value)
        setDrawerTitle(title)
    }

    const handleSubmit = (title:string) => {
        setOpen(false)
        if(title === "Accept") {
            navigate("/operation/plotting/flash-route")
        }else {
            navigate("/operation/order-processing/flash-route")
        }
        toast(``, {
            description: "Order " + title,
            action: {
                label: 'close',
                onClick: () => console.log('close')
            },
            position: 'top-center',
            duration: 2000
        });
    }

    const routeConfig: BreadcrumbTypes = [
        {
            title: 'Operation',
            path: '/operation/order-processing/flash-route',
            active: false,

        },
        {
            title: 'Order Processing',
            path: `/operation/order-processing${parentPath}`,
            active: false
        },
        {
            title: 'Order Detail',
            path: `/operation/order-processing${parentPath}/order-details/${id}/order-summary`,
            active: true
        },
    ]

    const dataItems: INavbarMenuItems = [
        {
            title: 'Order Summary',
            path: `/operation/order-processing${parentPath}/order-details/${id}/order-summary`,
        },
        {
            title: 'Tracking Info',
            path: `/operation/order-processing${parentPath}/order-details/${id}/tracking-info`,
        },
        {
            title: 'Logs',
            path: `/operation/order-processing${parentPath}/order-details/${id}/logs`,
        },
    ];

    const {
        orderId = '545-866-888',
        collectionRequired = 'Yes',
        operationID = "27-1973-05",
        collectionID = '01-256-96',
        noOfItems = "5",
        EstimatedDistance = "8km",
        ETA = "00:30",
        orderDate = '24-10-2024 14:15:00',
        courierZone = "In-City",
        startPoint = "",
        endPoint = "",
        weight = '750g',
        dimensions = '10 x 13 x 12',
        status = "Placed",
    }:any = userDetails

    const OrderProductType: OrderCardTypes = [
        { label: 'Operation ID', value: operationID },
        { label: 'Order ID', value: orderId},
        { label: 'Collection Required', value: collectionRequired  },
        { label: 'Collection ID', value: collectionID },
        { label: 'Order Status', value: <span>{ButtonByType(status, "", ButtonVarient.secondary , "h-[22px] btn btn-xs text-sm btn-outline rounded-2xl min-w-[85px] justify-center whitespace-nowrap")}</span> },
        { label: 'Courier Zone', value:  courierZone },
        { label: 'Date', value:  orderDate },
        { label: 'Signature Required:', value: 'Yes' },
        { label: '2FA', value: 'No' },
    ];

    const OrderDrawerProductType: any = [
        { label: 'Operation ID', value: operationID },
        { label: 'Order ID', value: orderId},
        { label: 'Collection Required', value: 'Yes' },
        { label: 'Collection ID', value: collectionID },
        { label: 'Courier Zone', value:  courierZone },
        { label: 'Date', value:  orderDate },
        { label: 'Signature Required:', value: 'Yes' },
        { label: '2FA', value: 'No' },
    ];

    const orderInfo: any = [
        { label: 'Order ID', value: orderId },
        { label: 'Order Status', value: status },
        { label: 'Courier Zone', value: courierZone },
        { label: 'Date', value: orderDate },
        { label: 'Signature Required:', value: 'Yes' },
        { label: '2FA', value: 'No' },
    ];

    const senderInfo: OrderCardTypes = [
        { label: 'Customer ID​', value: '185-556-33' },
        { label: 'Name', value: 'Jafar Mustafa' },
        { label: 'Email​', value: 'Jafarmustafa@example.com' },
        { label: 'Phone Number​', value: '+964770 8887585' },
        { label: 'City', value: 'Baghdad' },
    ];

    const itemInfo: any = [
        { label: 'Title', value: 'Large letter' },
        { label: 'Dimensions', value: dimensions },
        { label: 'Weight', value: weight },
        { label: 'Price​', value: '1.55$' },
    ]

    // Central location (Iraq) prop varibale mapCenter
    const center:MapCenterLocationType = {
        lat: 34.584579887040746, 
        lng: 44.947266377998695,
      };
    
      // Central location (Iraq) "locationList"
      const locations:MapLocationType[] = [
        {
          id: 1,
          lat: 35.566864,
          lng: 45.416107,
          name: 'HC48+4QG, Sulaymaniyah, Sulaymaniyah Governorate, Iraq',
          label: 'From',
        },
        {
          id: 2,
          lat: 33.312805,
          lng: 44.361488,
          name: '888P+WJM, Baghdad, Baghdad Governorate, Iraq',
          label: 'To',
        },
      ];

    const renderContent = () => {
        return (
            <Grid mdCol='2' lgCol='2' xlCol='2' className="px-2">
                <div className='mt-0 mb-2'>
                    <div className="flex-wrap gap-2 px-0 border-b-0">
                        <h3 className="card-title font-medium text-2xl">
                            {"Order Info"}
                        </h3>
                    </div>
                    <OrderDetailCard
                        className="border-0"
                        detailList={OrderProductType}
                    />
                    {/* <SmallCard className="custom-b-shadow" /> */}
                    <OrderDetailCard
                        className="border-0 custom-b-shadow h-28 mb-2"
                        withIcon={true}
                        iconSrc={toAbsoluteUrl('/media/app/opration-icon/delivary-Box.svg')}
                        detailList={itemInfo}
                    />
                    <div className="flex-wrap gap-2 px-0 border-b-0">
                        <h3 className="card-title font-medium text-2xl">
                            {"Sender Details​"}
                        </h3>
                    </div>
                    <OrderDetailCard
                        className="border-0"
                        detailList={senderInfo}
                    />
                    <div className="flex-wrap gap-2 px-0 border-b-0">
                        <h3 className="card-title font-medium text-2xl">
                            {"Commodities​"}
                        </h3>
                    </div>
                    <div className="mt-1">
                        <div className="text-sm text-gray-600 pb-1 pe-1">
                            {"Includes Lithium Battery"}
                        </div>
                    </div>
                    <div className="text-sm text-gray-600 pb-1 pe-1">
                        {"Lorem Ipsum is simply dummy text of the printing and typesetting industry"}
                    </div>
                    <a href="#" onClick={() => setIsOpen(true)} className="underline text-primary text-sm" >View Images</a>
                </div>
                <div className='mt-1 mb-2'>
                    <div className="mt-6 mb-4">
                        {/* <img src={toAbsoluteUrl('/media/app/map-img.png')} alt="map" className="w-full" /> */}
                        <FromToGMap  
                            mapCenter={center}
                            locationList={locations}
                        />
                    </div>
                    <SmallCard
                        className="custom-b-shadow mb-4 h-24"
                        title="From"
                        content={<span className="font-medium text-gray-700 text-2xs w-[250px]">
                            {"HC48+4QG, Sulaymaniyah, Sulaymaniyah Governorate, Iraq"}
                        </span>}
                        iconSrc={toAbsoluteUrl('/media/app/opration-icon/geo-alt-fill.svg')}
                        primaryBtn={<a className="btn btn-icon btn-xs btn-clear btn-light" href={userAddress.fromAddress} target="_blank" >
                            <img src={toAbsoluteUrl('/media/app/opration-icon/link-icon.svg')} className="h-[17px]" alt="" />
                        </a>}
                    />
                    <SmallCard
                        className="custom-b-shadow mb-4 h-24"
                        title="To"
                        content={<span className="font-medium text-gray-700 text-2xs">
                            {"888P+WJM, Baghdad, Baghdad Governorate, Iraq"}
                        </span>}
                        iconSrc={toAbsoluteUrl('/media/app/opration-icon/geo-alt-fill.svg')}
                        primaryBtn={<a className="btn btn-icon btn-xs btn-clear btn-light" href={userAddress.toAddress} target="_blank" >
                            <img src={toAbsoluteUrl('/media/app/opration-icon/link-icon.svg')} className="h-[17px]" alt="" />
                        </a>}
                    />
                </div>
            </Grid>
        )
    }

    const renderRightSideButton = () => {
        return (
            <div className="btn-right-tabs">
                <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(true, "Accept")}>Accept</button>
                <button className="btn btn-sm btn-outline btn-warning text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base whitespace-nowrap" onClick={() => toggleDrawer(true, "Put On Hold")}>Put On Hold</button>
                <button className="btn btn-sm btn-outline btn-danger text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(true, "Cancel")}>Cancel</button>
            </div>
        )
    }

    return (
        <OrderDetailWrapper
            // pageTitle={"Order Info"}
            // scoundTitle={"Customer Details​"}
            totalCount={25}
            breadcrumbRoutes={routeConfig}
            navRoutes={dataItems}
            rightSideTab={renderRightSideButton}
        >
            {renderContent()}
            <ModalComponent
                open={isOpen}
                onOpenChange={() => setIsOpen(!isOpen)}
                className={`product-image-slider-modal rounded-2xl`}
                content={<div className="h-full w-full">
                    <ImageSlider />
                </div>
                }
            />
            <Drawer anchor={"right"} className="opration-details-drawer" open={open} onClose={() => toggleDrawer(false)}>
                <div className="">
                    <div className="flex-wrap gap-2 px-0 border-b-0">
                        <h3 className="card-title font-medium text-2xl my-2 mx-4">
                            {drawerTitle}
                        </h3>
                    </div>
                    <OrderDetailCard
                        className="border-0 mx-4 px-2 custom-b-shadow rounded-lg"
                        detailList={OrderDrawerProductType}
                    />
                    <div className="flex-wrap gap-2 px-0 border-b-0 mt-2 mx-2">
                        <div className="text-sm text-gray-600 pb-2 px-2 pe-1">
                            {"Notes"}
                        </div>
                        <div className="px-2">
                            <Textarea className="bg-neutral-100" placeholder="Type Here" />
                        </div>
                    </div>
                    <div className="flex justify-between gap-2 px-0 border-b-0 mt-2 px-2 w-full bottom-5 absolute">
                        <button className="btn btn-sm btn-outline btn-secondary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => toggleDrawer(false)}>Cancel</button>
                        <button className="btn btn-sm btn-outline btn-primary text-center mx-2 mt-1 min-w-[120px] items-center justify-center text-base" onClick={() => handleSubmit(drawerTitle)}>{drawerTitle}</button>
                    </div>
                </div>
            </Drawer>
        </OrderDetailWrapper>
    )
}

export default OperationOrderDetail;



