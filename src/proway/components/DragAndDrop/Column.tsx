import React from "react";
import { KeenIcon } from "@/components";
import { toAbsoluteUrl } from "@/utils";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";
import { useState } from "react";
import Checkbox from '@mui/material/Checkbox';

const Task = ({ id, data, handleChange, checked }: any) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  return (
    <tbody
      key={id}
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="[&amp;_tr:last-child]:border-0 task"
    >
      <tr className="border-b hover:bg-muted/30 data-[state=selected]:bg-muted/50 [&amp;_>:last-child]:border-e-0">
        <td className="p-2.5 border align-middle [&amp;:has([role=checkbox])]:p-0">
          {/* <button type="button" role="checkbox" aria-checked="false" data-state="unchecked" value="on"
            className="peer size-5 bg-light-light shrink-0 rounded-md border border-input ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:border-primary data-[state=checked]:text-primary-foreground align-[inherit]"
            aria-label="Select row">
          </button> */}
          <Checkbox
            checked={checked.includes(id)}
            onChange={(event) => handleChange(event, id)}
            inputProps={{ 'aria-label': 'controlled' }}
          />
        </td>
        {/* <td className="p-2.5 border align-middle [&amp;:has([role=checkbox])]:p-0 text-gray-800 font-normal">
          {data.operationID}
        </td> */}
        <td className="p-2.5 border align-middle [&amp;:has([role=checkbox])]:p-0 text-gray-800 font-normal">
          <div className="flex items-center gap-1">
            <div className="flex flex-col gap-0.5">
              <a className="text-sm font-medium text-gray-900 hover:text-primary-active mb-px"
                href="/operation/order-processing/batch-route">
                {data.orderId}
              </a>
            </div>
          </div>
        </td>
        <td className="p-2.5 border align-middle [&amp;:has([role=checkbox])]:p-0">
          {data.dimensions}
        </td>
        <td className="p-2.5 border align-middle [&amp;:has([role=checkbox])]:p-0">
          {data.weight}
        </td>
        {/* <td className="p-2.5 border align-middle [&amp;:has([role=checkbox])]:p-0">
          {data.courierZone}
        </td>
        <td className="p-2.5 border align-middle [&amp;:has([role=checkbox])]:p-0 text-gray-800 font-normal">
          <div className="flex items-center gap-2">
            <div className="flex flex-col gap-0.5">
              <a href="https://www.google.com/maps/place/HC48%2B4QG,+Sulaymaniyah,+Kurdistan+Region,+Iraq/@35.5560672,45.4141989,17.31z/data=!4m5!3m4!1s0x40002c0536d143b1:0x16fc478b0991a069!8m2!3d35.5553125!4d45.4169531?entry=ttu&amp;g_ep=EgoyMDI1MDEwNy4wIKXMDSoASAFQAw%3D%3D"
                target="_blank" className="text-sm font-medium hover:text-primary-active mb-px whitespace-nowrap">
                <span className="min-w-12 inline-block">{data.from}</span>
                <img src={toAbsoluteUrl('/media/app/link-icon.svg')} className='w-auto h-17 inline-block mx-2' alt="link-icon" />
              </a>
            </div>
          </div>
        </td>
        <td className="p-2.5 border align-middle [&amp;:has([role=checkbox])]:p-0">
          <div className="flex items-center gap-4">
            <div className="flex flex-col gap-0.5 whitespace-nowrap">
              <a href="https://www.google.com/maps/place/888P%2BWJM,+Baghdad,+Baghdad+Governorate,+Iraq/@33.3173375,44.3339666,17z/data=!3m1!4b1!4m5!3m4!1s0x15577f67a0a74193:0x578d37177bdf3d1e!8m2!3d33.3173375!4d44.3365469?entry=ttu&amp;g_ep=EgoyMDI1MDEwNy4wIKXMDSoASAFQAw%3D%3D"
                target="_blank" className="text-sm font-medium hover:text-primary-active mb-px">
                <span className="min-w-12 inline-block">{data.to}</span>
                <img src={toAbsoluteUrl('/media/app/link-icon.svg')} className='w-auto h-17 inline-block mx-2' alt="link-icon" />
              </a>
            </div>
          </div>
        </td> */}
      </tr>
    </tbody>
  );
};

export const Column = ({ tasks }: any) => {
  const [searchInput, setSearchInput] = useState('');
  const [checked, setChecked] = React.useState(true);
  const [checkedAll, setCheckedAll] = React.useState(true);
  const [checkedList, setCheckedList] = React.useState([]);

  
  // const tableHead = ["Operation ID", "Order ID", "Dimensions", "Weight", "Courier Zone", "From", "To"]
  const tableHead = ["Order ID", "Dimensions", "Weight"]
  const tableColumn = [...tasks]

  const handleChangeAll = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCheckedAll(event.target.checked);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>, id:any) => {
    console.log(event.target.checked, "event.target.checked", id)
    setChecked(event.target.checked);
    if(event.target.checked){
      let updatedList:any = checkedList;
      updatedList.push(id)
      setCheckedList(updatedList)
    }
    else {
      let updatedList:any = checkedList.filter((item:any) => item.id !== id);
      console.log(updatedList, "updatedList")
      setCheckedList(updatedList)
    }
  };

  const handleSearchTable = (e: any) => {
    e.preventDefault()
    setSearchInput(e.target.value)
    // const updatedlist: any = tasks.filter((val: any) => (val?.operationID?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
    //     val?.collectionID?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase()) ||
    //     val?.orderId?.toString()?.toLowerCase()?.includes(e.target.value.toString().toLowerCase())
    // ));
    // setTableList(updatedlist)
  }

  const Toolbar = () => {

    return (
      <div className="card-header flex-wrap gap-2 border-b-0 px-5">
        <div className="flex flex-wrap gap-2 lg:gap-5 justify-between w-full">
          <div className="flex">
            <label className="input input-sm">
              <KeenIcon icon="magnifier" />
              <input
                type="text"
                placeholder="Search"
                value={searchInput}
                onChange={(e) => handleSearchTable(e)}
              />
            </label>
          </div>
          <button className="btn btn-sm btn-outline btn-primary">
            {"Add"}
          </button>
        </div>
      </div>
    );
  };


  return (
    <div className='Operation-Batch-split-Table mb-2 mr-3'>
      <div className="column relative w-full scrollable-x-auto border rounded-md">
        {/* {Toolbar()} */}
        <table className="w-full align-middle text-left rtl:text-right caption-bottom text-sm" data-table="true">
          <thead className="[&_tr]:border-b">
            <tr className="border-b bg-muted/30 data-[state=selected]:bg-muted [&_>:last-child]:border-e-0">
              <th colSpan={1} className="px-2.5 border-e h-12 text-left rtl:text-right align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pe-0 w-0">
                <Checkbox
                  checked={checkedAll}
                  onChange={handleChangeAll}
                  inputProps={{ 'aria-label': 'controlled' }}
                  aria-label="Select all"
                />
              </th>
              {tableHead.map((head: string, index: number) => {
                return (
                  <th key={index} colSpan={1} className="px-2.5 border-e h-12 text-left rtl:text-right align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pe-0">
                    <div className="flex items-center space-x-2">
                      <button className="inline-flex items-center justify-center whitespace-nowrap font-medium ring-0 focus:ring-0 ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-ring focus-visible:ring-offset-0 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground text-xs btn-sm rounded-md px-3 gap-1 -ms-3 h-8 data-[state=open]:bg-accent !ring-0 !ring-offset-0" type="button" id="radix-:r2:" aria-haspopup="menu" aria-expanded="false" data-state="closed">
                        <span className="text-sm capitalize">{head}</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-chevrons-up-down !size-[0.825rem]"><path d="m7 15 5 5 5-5"></path><path d="m7 9 5-5 5 5"></path></svg>
                      </button>
                    </div>
                  </th>
                )
              })
              }
            </tr>
          </thead>
          <SortableContext items={tasks} strategy={verticalListSortingStrategy}>
            {tasks.map((task: any) => (<Task id={task.id} data={task} checked={checkedList} handleChange={handleChange} />))}
          </SortableContext>
        </table>
      </div>
    </div>
  );
};