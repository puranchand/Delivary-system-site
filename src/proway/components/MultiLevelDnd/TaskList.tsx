import { useDroppable } from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";
import { FC, useState } from "react";
import TaskItem from "./TaskItem";
import { KeenIcon } from "@/components";
import { Checkbox } from "@mui/material";

interface ITaskList {
  title: string;
  tasks: string[];
  index: number;
}

const TaskList: FC<ITaskList> = (props) => {
  const { setNodeRef } = useDroppable({ id: props?.title });

  const [searchInput, setSearchInput] = useState('');
  // ["Operation ID", "Order ID", "Dimensions", "Weight", "Courier Zone", "From", "To"]
  const tableHead = ["Operation ID", "Weight", "Courier Zone", "To"]
  const tableColumn = [...props.tasks]

  const handleSearchTable = (e: any) => {
    e.preventDefault()
    setSearchInput(e.target.value)
  }

  const Toolbar = (tableName: any) => {
    let buttonLabel = "Add"
    if (tableName === "table2") {
      buttonLabel = "Accept"
    }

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
            {buttonLabel}
          </button>
        </div>
      </div>
    );
  };

  // console.log(props?.title, "props?.title")

  return (
    <div className=' mb-2 w-full overflow-x-hidden' key={`${props.index}-${props?.title}`}>
      <div className="column relative w-full border rounded-md ">
        {Toolbar(props?.title)}
        <div className="overflow-x-auto">
        <table className="w-full align-middle text-left rtl:text-right caption-bottom text-sm min-height-[200px] overflow-x-auto" data-table="true" ref={setNodeRef} >
          <thead className="[&_tr]:border-b overflow-x-auto">
            <tr className="border-b bg-muted/30 data-[state=selected]:bg-muted [&_>:last-child]:border-e-0">
              <th colSpan={1} className="px-2.5 border-e h-12 text-left rtl:text-right align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pe-0 w-0">
                {/* <button type="button" role="checkbox" aria-checked="false" data-state="unchecked" value="on" className="peer size-5 bg-light-light shrink-0 rounded-md border border-input ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:border-primary data-[state=checked]:text-primary-foreground align-[inherit]" aria-label="Select all" /> */}
                <Checkbox className="peer size-5 bg-light-light shrink-0 rounded-md border border-input ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:border-primary data-[state=checked]:text-primary-foreground align-[inherit]" aria-label="Select all" />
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
          <SortableContext id={props.title} items={props.tasks}>
            <tbody
              className="[&amp;_tr:last-child]:border-0 task"
              ref={setNodeRef}
            >
              {props.tasks?.length ? props.tasks.map((task, i) => (
                <TaskItem key={i} data={task} />
              ))
                :
                <tr className="border-b hover:bg-muted/30 data-[state=selected]:bg-muted/50 [&amp;_>:last-child]:border-e-0">
                  <td className="p-2.5 border align-middle [&amp;:has([role=checkbox])]:p-0">
                    {/* <button type="button" role="checkbox" aria-checked="false" data-state="unchecked" value="on"
                      className="peer size-5 bg-light-light shrink-0 rounded-md border border-input ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:border-primary data-[state=checked]:text-primary-foreground align-[inherit]"
                      aria-label="Select row">
                    </button> */}
                    <Checkbox
                      className="peer size-5 bg-light-light shrink-0 rounded-md border border-input ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:border-primary data-[state=checked]:text-primary-foreground align-[inherit]"
                      aria-label="Select row"
                    />
                  </td>
                  <td className="p-2.5 border align-middle [&amp;:has([role=checkbox])]:p-0 text-gray-800 font-normal">

                  </td>

                  <td className="p-2.5 border align-middle [&amp;:has([role=checkbox])]:p-0">

                  </td>
                  <td className="p-2.5 border align-middle [&amp;:has([role=checkbox])]:p-0">

                  </td>

                  <td className="p-2.5 border align-middle [&amp;:has([role=checkbox])]:p-0">

                  </td>
                </tr>
              }
            </tbody>
          </SortableContext>
        </table>
        </div>
      </div>
    </div>

  );
};

export default TaskList;
