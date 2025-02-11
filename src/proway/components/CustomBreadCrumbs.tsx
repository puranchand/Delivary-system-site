import { Fragment } from 'react';
import { useLocation } from 'react-router';

import { KeenIcon } from '@/components';
import { MenuLink, TMenuBreadcrumbs } from '@/components/menu';

const CustomBreadCrumbs = (props: any) => {
  const { pathname } = useLocation();
  const items = props.data

  const renderItems = (items: TMenuBreadcrumbs) => {
    return items.map((item, index) => {
      const last = index === items.length - 1;

      return (
        <Fragment key={`root-${index}`}>
          {/* {item.path == pathname ? */}
          <MenuLink
            path={item.path}
            className={`BreadCrumbs-text ${item.active === true ? 'hover:text-primary' : 'hover:text-primary'}`}
          >
            {item.title}
          </MenuLink>
          {/* :
            <span
              className={`text-gray-700`}
              key={`item-${index}`}
            >
              {item.title}
            </span>
          } */}
          {!last && (
            <KeenIcon icon="right" className="text-gray-500 text-3xs" key={`separator-${index}`} />
          )}
        </Fragment>
      );
    });
  };

  const render = () => {
    return (
      <div className='inline-block'>
        <div className={`flex [.header_&]:below-lg:hidden items-center gap-1.25 text-xs lg:text-sm font-medium mb-2.5 lg:mb-0 ${props.className}`}>
          {items && renderItems(items)}
        </div>
      </div>
    );
  };

  return render();
};

export default CustomBreadCrumbs;
