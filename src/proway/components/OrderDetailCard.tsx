interface IAboutTable {
    status: string;
    info: string;
  }
  interface IAboutTables extends Array<IAboutTable> {}
  
  const OrderDetailCard = (props: any) => {
    const tables: IAboutTables = [
      { status: 'Order ID', info: '545-866-888' },
      { status: 'Order Status:', info: 'Placed' },
      { status: 'Carrier Zone:', info: 'In-City' },
      { status: 'Date:', info: '24-10-2024 14:15:00' },
      { status: 'Signature Required:', info: 'Yes' },
      { status: '2FA:', info: 'No' },
    ];
  
    const renderTable = (table: IAboutTable, index: number) => {
      return (
        <tr key={index}>
          <td className="text-sm text-gray-600 pb-3.5 pe-3">{table.status}</td>
          <td
            className="text-sm text-gray-900 pb-3.5"
            dangerouslySetInnerHTML={{ __html: table.info }}
          />
        </tr>
      );
    };
  
    return (
      <div className={props.className ? props.className :"card"}>
        {props.headerTitle ? <div className="card-header">
          <h3 className="card-title">{props.headerTitle}</h3>
        </div> : ""}
  
        <div className="card-body pt-4 pb-3 px-0">
          <table className="table-auto">
            <tbody>
              {tables.map((table, index) => {
                return renderTable(table, index);
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  };
  
  export { OrderDetailCard, type IAboutTable, type IAboutTables };
  