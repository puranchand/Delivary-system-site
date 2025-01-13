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

interface INavbarMenuItem {
    title: string;
    path: string;
    icon?: any;
    type?: string;
}

const routeConfig: any = [
    {
        title: 'Order Processing',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/opration-icon/order-processing.svg'),
        path: '/operation/order-processing/flash-route'
    },
    {
        title: 'Plotting',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/opration-icon/plotting.svg'),
        path: '/operation/plotting/flash-route'
    },
    {
        title: 'Plans',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/opration-icon/plans.svg'),
        path: '/operation/plans/flash-route'
    },
    {
        title: 'Mapped Out',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/opration-icon/mapping.svg'),
        path: '/operation/mapped-out/flash-route'
    },
    {
        title: 'Shipments',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/opration-icon/shipping.svg'),
        path: '/operation/shipments/flash-route'
    },
]

const NavHeader = () => {
    const history = useNavigate();
    const desktopMode = useResponsive('up', 'lg');
    const mobileMode = useResponsive('down', 'lg');
    const [activePath, setActivePath] = useState("")


    useEffect(() => {
        let path = window.location.pathname
        setActivePath(path)
    }, [])

    const handleLinkClick = (link: string): any => {
        setActivePath(link)
        history(link)
    }

    return (
        <>
            {mobileMode &&
                <>
                    <div className="sm-top-nav-header bg-[--tw-header-bg] dark:bg-[--tw-header-bg-dark]">
                        <div className=" flex flex-wrap justify-between items-center gap-2">
                            <div className="grid">
                                <div className="scrollable-x-auto">
                                    <Menu highlight={true} className="gap-2 lg:gap-7.5">
                                        {routeConfig.map((item: INavbarMenuItem, index: number) => (
                                            <MenuItem
                                                key={index}
                                                className="pt-1"
                                            >
                                                <MenuLink path={item.path} className="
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
                                                    "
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
                                                            className="active-svg h-[25px] w-auto"
                                                        />
                                                        {/* <KeenIcon icon={"category"} className="text-1.5xl" /> */}
                                                    </MenuIcon>
                                                    <MenuTitle className="
                                                            text-nowrap 
                                                            font-medium 
                                                            text-xs 
                                                            text-gray-800 
                                                            menu-item-here:text-primary
                                                            menu-item-active:text-primary
                                                            menu-link-hover:text-primary
                                                            ">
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

export default NavHeader;