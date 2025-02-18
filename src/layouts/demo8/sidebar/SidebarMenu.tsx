/* eslint-disable no-unused-vars */
// @ts-nocheck
import { KeenIcon } from '@/components/keenicons';
import {
  IMenuItemConfig,
  Menu,
  MenuArrow,
  TMenuConfig,
  MenuIcon,
  MenuItem,
  MenuLink,
  MenuSeparator,
  MenuSub,
  MenuTitle
} from '@/components/menu';
// import { useMenus } from '@/providers';
// import { useResponsive } from '@/hooks';
import { useLanguage } from '@/i18n';
import { removeLocalStorageItem } from '@/lib/utils';
import { usePathname } from '@/providers';
import { toAbsoluteUrl } from '@/utils';

const SidebarMenu = () => {
  const isDesktop = true
  // useResponsive('up', 'sm');
  // const { getMenuConfig } = useMenus();
  // const primaryMenuConfig = getMenuConfig('primary');
  // const megaMenuConfig = getMenuConfig('mega');
  const { isRTL } = useLanguage();
  const { pathname } = usePathname();

  const menuConfig:any = [
    {
      title: 'Dashboard',
      type: 'img',
      icon: toAbsoluteUrl('/media/app/sidebar/dashboard-menu-icon.svg'),
      path: '/dashboard/operations',
      active: 'dashboard'
    },
    {
      title: 'Operation',
      type: 'img',
      icon: toAbsoluteUrl('/media/app/sidebar/cogwheel.svg'),
      path: '/operation/order-processing/flash-route',
      active: 'operation'
      // children: primaryMenuConfig?.[2].children
    },
    {
      title: 'Drivers',
      type: 'img',
      icon: toAbsoluteUrl('/media/app/sidebar/Driver-icon.svg'),
      path: '/drivers',
      active: 'drivers'
      // children: primaryMenuConfig?.[3].children
    },
    {
      title: 'Vehicles',
      type: 'img',
      icon: toAbsoluteUrl('/media/app/sidebar/delivery-icon.svg'),
      path: '/vehicles',
      active: 'vehicles'
      // children: primaryMenuConfig?.[4].children
    },
    {
      title: 'Customers',
      type: 'img',
      icon: toAbsoluteUrl('/media/app/sidebar/customer-icon.svg'),
      path: '/customers/customer-list',
      active: 'customers'
    },
    {
      title: 'Shipments',
      type: 'img',
      icon: toAbsoluteUrl('/media/app/sidebar/distribution-icon.svg'),
      path: '/shipments/pre-shipment',
      active: 'shipments'
    },
    {
      title: 'Settings',
      type: 'img',
      icon: toAbsoluteUrl('/media/app/sidebar/setting-icon.svg'),
      path: '/settings/users',
      active: 'settings'
      // children: megaMenuConfig?.[5].children
    }
  ];

  const buildMenu = (items: TMenuConfig) => {
    return items.map((item, index) => {
      return buildMenuItemRoot(item, index);
    });
  };

  const handleClickPath = () => {
    removeLocalStorageItem("orderUserList")
  }

  const buildMenuItemRoot = (item: IMenuItemConfig, index: number, level: number = 0) => {
    let activePath = pathname?.split("/")[1];
    if (item.children) {
      return (
        <MenuItem
          key={index}
          className={activePath === (item.children.active) ? ` active show here` : ''}
          toggle="dropdown"
          trigger="hover"
          dropdownProps={{
            placement: isRTL() ? 'right-end' : 'right-start',
            modifiers: [
              {
                name: 'offset',
                options: {
                  offset: isRTL() ? [10, 14] : [-10, 14] // [skid, distance]
                }
              }
            ]
          }}
        >
          <MenuLink
            className="
              rounded-[9px] 
              border 
              border-transparent
              w-[62px]
              h-[60px]
              flex flex-col 
              justify-center 
              items-center 
              gap-1 p-2 
              grow
            "
          >
            {item.icon && (
              <MenuIcon
                className={`
                  menu-item-here:text-primary
                  menu-item-active:text-primary
                  menu-link-hover:text-primary
                  text-gray-600`}
              >
                {item.type === "img" ?
                  <img
                    src={item.icon}
                    className="active-svg"
                  />
                  :
                  <KeenIcon icon={item.icon} className="text-1.5xl" />
                }
              </MenuIcon>
            )}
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
              {item.title}
            </MenuTitle>
          </MenuLink>
          <MenuSub className="menu-default gap-0.5 w-[220px] scrollable-y-auto lg:overflow-visible max-h-[50vh]">
            {buildMenuChildren(item.children, level + 1)}
          </MenuSub>
        </MenuItem>
      );
    } else {
      return (
        <MenuItem key={index} className={(pathname  !== "/" ) && (activePath === (item.active)) ? ` active show here` : ''}>
          <MenuLink
            path={item.path}
            onClick={() => handleClickPath()}
            className="
              rounded-[9px] 
              border 
              border-transparent
              w-[62px]
              h-[60px]
              flex 
              flex-col 
              justify-center 
              items-center 
              gap-1 p-2
            "
          >
            {item.icon && (
              <MenuIcon
                className="
                  menu-item-here:text-primary
                  menu-item-active:text-primary
                  menu-link-hover:text-primary
                  text-gray-600
                "
              >
                {item.type === "img" ?
                  <img
                    src={item.icon}
                    className="active-svg"
                  />
                  :
                  <KeenIcon icon={item.icon} className="text-1.5xl" />
                }

                {/* <KeenIcon icon={item.icon} className="text-1.5xl" /> */}
              </MenuIcon>
            )}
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
              {item.title}
            </MenuTitle>
          </MenuLink>
        </MenuItem>
      );
    }
  };

  const buildMenuChildren = (items: TMenuConfig, level: number) => {
    return items.map((item, index) => {
      if (!item.disabled) {
        return buildMenuItemChild(item, index, level);
      }
    });
  };

  const buildMenuItemChild = (item: IMenuItemConfig, index: number, level: number = 0) => {
    if (item.separator) {
      return <MenuSeparator key={index} />;
    } else if (item.children) {
      return (
        <MenuItem
          key={index}
          toggle={isDesktop ? 'dropdown' : 'accordion'}
          trigger={isDesktop ? 'hover' : 'click'}
          dropdownProps={{
            placement: 'right-start'
          }}
        >
          <MenuLink className="grow cursor-pointer">
            <MenuTitle>{item.title}</MenuTitle>
            <MenuArrow>
              <KeenIcon icon="right" className="text-3xs rtl:translate rtl:rotate-180" />
            </MenuArrow>
          </MenuLink>
          <MenuSub className="menu-default gap-0.5 w-[220px] scrollable-y-auto lg:overflow-visible max-h-[50vh]">
            {buildMenuChildren(item.children, level + 1)}
          </MenuSub>
        </MenuItem>
      );
    } else {
      return (
        <MenuItem key={index}>
          <MenuLink path={item.path}>
            <MenuTitle>{item.title}</MenuTitle>
          </MenuLink>
        </MenuItem>
      );
    }
  };

  return (
    <Menu highlight={true} multipleExpand={false} className="flex flex-col gap-2.5 grow">
      {menuConfig && buildMenu(menuConfig)}
    </Menu>
  );
};

export { SidebarMenu };
