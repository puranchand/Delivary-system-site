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

{/* <Route path="/settings/roles" element={<SettingUser />} />
<Route path="/settings/locations" element={<SettingUser />} />
<Route path="/settings/profile" element={<SettingUser />} />
<Route path="/settings/shipment-stages" element={<SettingUser />} />
<Route path="/settings/automation-rules" element={<SettingUser />} /> */}

const routeConfig: any = [
    {
        title: 'Users',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/setting-icon/user-icon.svg'),
        path: '/settings/users'
    },
    {
        title: 'Roles',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/setting-icon/Roles-icon.svg'),
        path: '/settings/roles'
    },
    {
        title: 'Locations',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/setting-icon/setting-location.svg'),
        path: '/settings/locations/country'
    },
    {
        title: 'profiles',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/setting-icon/setting-profile.svg'),
        path: '/settings/profile'
    },
    {
        title: 'Shipments Stages',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/setting-icon/shipmentStages.svg'),
        path: '/settings/shipment-stages'
    },
    {
        title: 'Automation Rules',
        type: 'img',
        icon: toAbsoluteUrl('/media/app/setting-icon/AutomationRules.svg'),
        path: '/settings/automation-rules'
    },
]

const SettingHeader = () => {
    // const { isInBound } = useSelector((state: RootState) => state.operation)
    // const dispatch = useDispatch()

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
                    h-[104px]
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
                        text-center
                        h-[83px]
                        inline-block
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
                <Container className="flex items-center justify-center flex-wrap gap-3 py-3 h-full">
                    <div className="flex items-center justify-between max-w-[507px] w-full">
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
                                                            whitespace-nowrap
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

export default SettingHeader;