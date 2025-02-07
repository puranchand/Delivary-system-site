import { KeenIcon, Menu, MenuItem, MenuToggle } from "@/components";
import { useLanguage } from "@/i18n";
import { IManageDataItem, IManageDataItems } from "@/pages/dashboards/demo2/blocks";
import { DropdownCard2 } from '@/partials/dropdowns/general';

const items: IManageDataItems = [
  {
    title: 'Delay in Shipment',
    description: 'Invoice #1234 is overdue. Please make the payment ASAP.',
    control: (
      <a href="#" className="text-sm text-primary btn-outline underline relative top-5 float-right">
        View Details
      </a>
    )
  },
  {
    title: 'High Priority',
    description: 'Dispute regarding Invoice #1234 is still open. Review it now.',
    control: (
      <a href="#" className="text-sm text-primary btn-outline underline relative top-10 float-right">
        View Details
      </a>
    )
  },
  {
    title: 'Unpaid Invoice',
    description: 'Invoice #1256 is unpaid for over a week. Please resolve.',
    control: (
      <a href="#" className="text-sm text-primary btn-outline underline relative top-5 float-right">
      View Details
    </a>
    )
  }
];

const AlertCardBox = (props: any) => {
  const { title } = props;
  const { isRTL } = useLanguage();

  const renderItem = (item: IManageDataItem, index: number) => {
    return (
      <div key={index} className="block py-4 gap-2.5 alert-card-item w-full mb-4">
        <div className="">
          <span className="font-medium text-sm text-red-600">{item.title}</span>
        </div>
        <div className="font-medium text-sm text-gray-900 my-4">
          <span className="text-2sm text-gray-700">{item.description}</span>
          {item.control}
        </div>
      </div>
    );
  };

  return (
    <div className="card w-full">
      <div className="card-header">
        <h3 className="card-title">{title}</h3>
        <Menu>
          <MenuItem
            toggle="dropdown"
            trigger="click"
            dropdownProps={{
              placement: isRTL() ? 'bottom-start' : 'bottom-end',
              modifiers: [
                {
                  name: 'offset',
                  options: {
                    offset: isRTL() ? [0, -10] : [0, 10] // [skid, distance]
                  }
                }
              ]
            }}
          >
            <MenuToggle className="btn btn-sm btn-icon btn-light btn-clear">
              <KeenIcon icon="dots-vertical" />
            </MenuToggle>
            {DropdownCard2()}
          </MenuItem>
        </Menu>
      </div>
      <div className="card-body px-3 py-4 w-full ">
        {items.map((item, index) => {
          return renderItem(item, index);
        })}
      </div>
    </div>

  );
}

export default AlertCardBox;