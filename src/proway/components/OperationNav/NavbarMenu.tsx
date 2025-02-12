import { Menu, MenuItem, MenuLink, MenuTitle } from '@/components';
import { removeLocalStorageItem } from '@/lib/utils';

interface INavbarMenuItem {
  title: string;
  path: string;
  icon?: any;
  type?: string;
}

interface INavbarMenuItems extends Array<INavbarMenuItem> {}

const NavbarMenu = (props:any) => {
  const items: INavbarMenuItems = props.data ? props.data : [
    {
      title: 'Flash Route',
      path: '/operation/order-processing/flash-route',
    },
    {
      title: 'Batch Route',
      path: '/operation/order-processing/batch-route',
    },
    {
      title: 'Domestic',
      path: '/operation/order-processing/domestic',
    },
    {
      title: 'International',
      path: '/operation/order-processing/international',
    },
  ];

  const handleMenuClick = () => {
    removeLocalStorageItem("orderUserList")
  }

  return (
    <div className="grid">
      <div className="scrollable-x-auto">
        <Menu highlight={true} className="gap-3 lg:gap-5">
          {items.map((item, index) => (
            <MenuItem
              key={index}
              className="pt-3.5 pb-1.5 border-b border-b-2 border-b-transparent menu-item-active:border-b-sky-500 px-3"
            >
              <MenuLink path={item.path} handleClick={() => handleMenuClick()} className="gap-2.5">
                <MenuTitle className="text-nowrap font-medium text-2sm text-gray-800 menu-item-active:text-gray-900 menu-item-active:font-medium menu-link-hover:text-gray-900">
                  {item.title}
                </MenuTitle>
              </MenuLink>
            </MenuItem>
          ))}
        </Menu>
      </div>
    </div>
  );
};

export { NavbarMenu };
