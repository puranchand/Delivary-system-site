import { toAbsoluteUrl } from "@/utils";

interface IAboutTable {
  label?: string;
  value?: any;
  labelIcon?: string;
  labelIconClass?: string;
}
export interface OrderCardTypes extends Array<IAboutTable> { }

const OrderDetailCard = (props: any) => {
  const { rightTextAlign } = props;

  const tables: OrderCardTypes = [
    { label: 'Order ID', value: '545-866-888' },
    { label: 'Order Status:', value: 'Placed' },
    { label: 'Courier Zone:', value: 'In-City' },
    { label: 'Date:', value: '24-10-2024 14:15:00' },
    { label: 'Signature Required:', value: 'Yes' },
    { label: '2FA:', value: 'No' },
  ];

  const renderTable = (table: IAboutTable, index: number) => {
    return (
      <tr key={index}>
        <td className="text-sm text-gray-600 pb-1 pe-1 my-1 flex items-center" style={{color: '#707070'}}>
          {table.labelIcon ? <img src={table.labelIcon ? table.labelIcon : toAbsoluteUrl('/media/file-types/word.svg')} className={`${table.labelIconClass ? table.labelIconClass : 'h-3.5 mr-2'}`} alt="" /> : ""}
          {table.label}
        </td>
        <td className={`text-sm text-gray-600 pb-1 my-1 ${rightTextAlign ? rightTextAlign : 'text-right'}`} style={{color: '#071437'}}>{table.value}</td>
      </tr>
    );
  };

  const DataList: any = (props.detailList && props.detailList?.length) ? props.detailList : tables;

  if (props.withIcon) {
    return (
      <div className={`card shadow-none flex items-center justify-between flex-row gap-1.5 p-2 rounded-lg bg-light-active ${props.className}`}>
        <div className="flex items-center gap-2.5 w-full">
          {props.icon ? props.icon : <img src={props.iconSrc ? props.iconSrc : toAbsoluteUrl('/media/file-types/word.svg')} className={`${props.iconClass ? props.iconClass : 'h-12'}`} alt="" />}
          <div className="flex flex-col gap-0.5 w-full">
            <div className="card-body pt-1 pb-1 px-0">
              <table className="table-auto w-full">
                <tbody>
                  {DataList?.length ? DataList.map((table: IAboutTable, index: number) => {
                    return renderTable(table, index);
                  }) : []}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={props.className ? props.className : "card"}>
      {props.headerTitle ? <div className="card-header">
        <h3 className="card-title">{props.headerTitle}</h3>
      </div> : ""}

      <div className="card-body pt-2 pb-2 px-0">
        <table className="table-auto w-full">
          <tbody>
            {DataList?.length ? DataList.map((table: IAboutTable, index: number) => {
              return renderTable(table, index);
            }) : []}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export { OrderDetailCard, type IAboutTable };
