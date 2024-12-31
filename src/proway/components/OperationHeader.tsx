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
        path: '/operation/order-processing'
    },
    {
        title: 'Plotting',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/opration-icon/plotting.svg'),
        path: '/operation/plotting'
    },
    {
        title: 'Plans',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/opration-icon/plans.svg'),
        path: '/operation/plans'
    },
    {
        title: 'Mapped Out',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/opration-icon/mapping.svg'),
        path: '/operation/mapped-out'
    },
    {
        title: 'Shipments',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/opration-icon/shipping.svg'),
        path: '/operation/shipments'
    },
]

const OperationHeader = () => {
    const history = useNavigate();
    const desktopMode = useResponsive('up', 'sm');
    const mobileMode = useResponsive('down', 'sm');
    const [activePath, setActivePath] = useState("")


    useEffect(() => {
        let path = window.location.pathname
        setActivePath(path)
    }, [])

    const handleLinkClick = (link: string): any => {
        setActivePath(link)
        history(link)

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
                ${activePath.includes(data.path) ? ' active-opration' : ''}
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
                        src={data.icon}
                        className="active-svg h-[50px] w-auto"
                    />
                    {/* <KeenIcon icon={"category"} className="text-1.5xl" /> */}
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
                </MenuTitle>
            </div>
        )
    }

    return (
        <>
            {desktopMode && <header className="operation-header w-full z-10 top-0 h-[120px] bg-[--tw-content-bg] fixed">
                <Container className="flex items-center justify-center flex-wrap gap-3 py-5">
                    <div className="flex items-center justify-between max-w-[600px] w-full">
                        {routeConfig.map((route: any, i: number) => {
                            return menuItem(route, i)
                        })}
                    </div>
                </Container>
            </header>
            }
            {mobileMode &&
                <>
                    {/* <div className="bg-[--tw-header-bg] dark:bg-[--tw-header-bg-dark] border-y border-t-gray-200 border-b-gray-200 mb-5 lg:mb-10">
                        <div className="container-fluid flex flex-wrap justify-between items-center gap-2">
                            <div className="grid">
                                <div className="scrollable-x-auto">
                                    <Menu highlight={true} className="gap-2 lg:gap-7.5">
                                        {routeConfig.map((item: INavbarMenuItem, index: number) => (
                                            <MenuItem
                                                key={index}
                                                className="pt-3 border-b border-b-transparent menu-item-active:border-b-gray-900"
                                            >
                                                <MenuLink path={item.path} className="
                                                    gap-2.5
                                                    rounded-[9px] 
                                                    border 
                                                    border-transparent
                                                    w-auto
                                                    h-[80px]
                                                    flex flex-col 
                                                    justify-center 
                                                    items-center 
                                                    gap-1 p-2 
                                                    grow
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
                                                            className="active-svg h-[30px] w-auto"
                                                        />
                                                    </MenuIcon>
                                                    <MenuTitle className="
                                                            text-nowrap 
                                                            font-medium 
                                                            text-2sm 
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
                    </div> */}
                    <div className=" bg-[--tw-header-bg] dark:bg-[--tw-header-bg-dark]">
                        <div className="container-fluid flex flex-wrap justify-center items-center gap-2 mt-4">
                            <div className="grid">
                                <div className="scrollable-x-auto">
                                    <Menu highlight={true} className="gap-2 lg:gap-7.5">
                                        {routeConfig.map((item: INavbarMenuItem, index: number) => (
                                            <MenuItem
                                                key={index}
                                                className="pt-1 border-b border-b-transparent menu-item-active:border-b-gray-900"
                                            >
                                                <MenuLink 
                                                path={item.path} 
                                                className="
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
                                                            className="active-svg h-[30px] w-auto"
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

export default OperationHeader;