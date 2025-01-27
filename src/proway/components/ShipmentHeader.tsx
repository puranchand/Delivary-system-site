import React, { useEffect, useState } from "react";
import { Container } from "@/components";
// import { KeenIcon } from '@/components/keenicons';
import {
    MenuIcon,
    MenuTitle,
    Menu, MenuItem, MenuLink,
} from '@/components/menu';
import { toAbsoluteUrl } from '@/utils';
import { useNavigate } from 'react-router-dom';
import { useResponsive } from "@/hooks";
import { usePathname } from "@/providers";
import { Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { toggleBound } from "@/redux/operationSlice";

interface INavbarMenuItem {
    title: string;
    path: string;
    icon?: any;
    type?: string;
}

const routeConfig: any = [
    {
        title: 'Pre Shipment',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/shipment-icon/pre-shipment.svg'),
        path: '/shipments/pre-shipment'
    },
    {
        title: 'In-Transit',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/shipment-icon/in-transit.svg'),
        path: '/shipments/in-transit'
    },
    {
        title: 'Delivery',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/shipment-icon/delivery.svg'),
        path: '/shipments/delivery'
    },
    {
        title: 'Post Delivery',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/shipment-icon/post-delivery.svg'),
        path: '/shipments/post-delivery'
    },
    {
        title: 'Records',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/shipment-icon/records.svg'),
        path: '/shipments/records'
    },
]

const OperationHeader = () => {
    const { isInBound } = useSelector((state: RootState) => state.operation)
    const dispatch = useDispatch()

    const history = useNavigate();
    const desktopMode = useResponsive('up', 'sm');
    const mobileMode = useResponsive('down', 'sm');


    const { pathname } = usePathname();
    const [activePath, setActivePath] = useState(pathname.split("/")[2])

    useEffect(() => {
        let path = pathname.split("/")[2]
        setActivePath(path)
    }, [])

    const handleLinkClick = (link: string): any => {
        setActivePath(link)
        history(link)
    }

    const handleBoundClick = (val: boolean) => {
        dispatch(toggleBound(val))
    }

    const onBoardingTabs = () => {

        return (
            <div
                key={"1-bound-btn"}
                className={`
                    menu-link
                    rounded-[9px] 
                    border 
                    m-w-[90px]
                    w-[80px]
                    h-[80px]
                    flex flex-col 
                    justify-center 
                    items-center 
                    gap-1 
                    py-1
                    px-1.5
                    grow
                    border-slate-200
                    border-solid
                    mr-4
                `}
            >
                <button
                    className={`w-full justify-center btn btn-sm rounded ${isInBound ? "btn-outline btn-primary" : ""}`}
                    onClick={() => handleBoundClick(true)}
                >
                    Inbound
                </button>
                <button
                    className={`w-full justify-center btn btn-sm rounded ${!isInBound ? "btn-outline btn-primary" : ""}`}
                    onClick={() => handleBoundClick(false)}
                >
                    Outbound
                </button>
            </div>
        )
    }

    const menuItem = (data: any, key: number) => {
        return (
            <div
                key={key}
                onClick={() => handleLinkClick(data.path)}
                className={`
                    menu-link
                    rounded-[9px] 
                    border 
                    border-transparent
                    w-[80px]
                    h-[80px]
                    flex flex-col 
                    justify-center 
                    items-center 
                    gap-1 p-2 
                    grow
                ${data.path.includes(activePath) ? ' active-opration' : ''}
                `}
            >
                <MenuIcon
                    className="
                        menu-item-here:text-primary
                        menu-item-active:text-primary
                        menu-link-hover:text-primary
                        text-gray-600,
                        relative
                    "
                >
                    <img
                        src={data.icon}
                        className="active-svg h-[50px] w-auto"
                    />

                </MenuIcon>
                <MenuTitle
                    className="
                        menu-item-here:text-primary
                        menu-item-active:text-primary
                        menu-link-hover:text-primary
                        font-medium
                        text-xs
                        text-gray-600
                    "
                >
                    {data.title}
                    <img
                        src={toAbsoluteUrl('/media/app/shipment-icon/arrow-doen-icon.svg')}
                        alt={"shipment"}
                        className="active-svg text-1.5xl ml-2"
                    />
                </MenuTitle>
            </div>
        )
    }

    return (
        <>
            {desktopMode && <header className="operation-header w-full z-10 top-0 h-[120px] bg-[--tw-content-bg] fixed">
                <Container className="flex items-center justify-center flex-wrap gap-3 py-3 h-full">
                    <div className="flex items-center justify-between max-w-[600px] w-full">
                        {/* {onBoardingTabs()} */}
                        {routeConfig.map((route: any, i: number) => {
                            return menuItem(route, i)
                        })}
                    </div>
                </Container>
            </header>
            }
            {mobileMode &&
                <>
                    <div className="bg-[--tw-header-bg] dark:bg-[--tw-header-bg-dark]">
                        <div className="container-fluid flex flex-wrap justify-center items-center gap-2 mt-4">
                            <div className="grid">
                                <div className="scrollable-x-auto">
                                    <Menu highlight={true} className="gap-2 lg:gap-7.5">
                                        {/* {onBoardingTabs()} */}
                                        {routeConfig.map((item: INavbarMenuItem, index: number) => (
                                            <MenuItem
                                                key={index}
                                                className="pt-1 border-b border-b-transparent menu-item-active:border-b-gray-900"
                                            >
                                                <MenuLink
                                                    path={item.path}
                                                    className={`
                                                    gap-1
                                                    rounded-[9px] 
                                                    border 
                                                    border-transparent
                                                    w-auto
                                                    h-[55px]
                                                    flex flex-col 
                                                    justify-center 
                                                    items-center 
                                                    gap-1 px-2 
                                                    ${item.path.includes(activePath) ? ' active-opration' : ''}
                                                `}
                                                >
                                                    <MenuIcon
                                                        className="
                                                                menu-item-here:text-primary
                                                                menu-item-active:text-primary
                                                                menu-link-hover:text-primary
                                                                text-gray-600
                                                            "
                                                    >
                                                        <img
                                                            src={item.icon}
                                                            className="active-svg h-[30px] w-auto"
                                                        />
                                                        {/* <KeenIcon icon={"category"} className="text-1.5xl" /> */}
                                                    </MenuIcon>
                                                    <MenuTitle
                                                        className="
                                                            text-nowrap 
                                                            font-medium 
                                                            text-xs 
                                                            text-gray-800 
                                                            menu-item-here:text-primary
                                                            menu-item-active:text-primary
                                                            menu-link-hover:text-primary
                                                        "
                                                    >
                                                        {item.title}
                                                    </MenuTitle>
                                                </MenuLink>
                                            </MenuItem>
                                        ))}
                                    </Menu>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            }
        </>
    )
}

export default OperationHeader;