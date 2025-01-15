import { toAbsoluteUrl } from "@/utils";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

// interface ITaskItem {
//   title: string;
// }

// const TaskItem = (props:any) => {
//   const { attributes, listeners, setNodeRef, transform, transition } =
//     useSortable({
//       id: props.data?.id
//     });
//   return (
//     <li
//       key={props.data?.id}
//       ref={setNodeRef}
//       {...listeners}
//       {...attributes}
//       style={{
//         transform: CSS.Transform.toString(transform),
//         transition: transition
//       }}
//       className={"task-list-item"}
//     >
//       {props.data?.operationID}
//     </li>
//   );
// };



// export default TaskItem;

const TaskItem = (props: any) => {
  const { data } = props;
  const { id } = data
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });


  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  return (
    <tbody
      key={props.data?.id}
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={{
        transform: CSS.Transform.toString(transform),
        transition: transition
      }}

      // key={data.id}
      // ref={setNodeRef}
      // style={style}
      // {...attributes}
      // {...listeners}
      className="[&amp;_tr:last-child]:border-0 task "
    >
      <tr className="border-b hover:bg-muted/30 data-[state=selected]:bg-muted/50 [&amp;_>:last-child]:border-e-0">
        <td className="p-2.5 border align-middle [&amp;:has([role=checkbox])]:p-0">
          <button type="button" role="checkbox" aria-checked="false" data-state="unchecked" value="on"
            className="peer size-5 bg-light-light shrink-0 rounded-md border border-input ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:border-primary data-[state=checked]:text-primary-foreground align-[inherit]"
            aria-label="Select row">
          </button>
        </td>
        <td className="p-2.5 border align-middle [&amp;:has([role=checkbox])]:p-0 text-gray-800 font-normal">
          {data.operationID}
        </td>
        {/* <td className="p-2.5 border align-middle [&amp;:has([role=checkbox])]:p-0 text-gray-800 font-normal">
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
        </td> */}
        <td className="p-2.5 border align-middle [&amp;:has([role=checkbox])]:p-0">
          {data.weight}
        </td>
        <td className="p-2.5 border align-middle [&amp;:has([role=checkbox])]:p-0">
          {data.carrierZone}
        </td>
        {/* <td className="p-2.5 border align-middle [&amp;:has([role=checkbox])]:p-0 text-gray-800 font-normal">
          <div className="flex items-center gap-2">
            <div className="flex flex-col gap-0.5">
              <a href="https://www.google.com/maps/place/HC48%2B4QG,+Sulaymaniyah,+Kurdistan+Region,+Iraq/@35.5560672,45.4141989,17.31z/data=!4m5!3m4!1s0x40002c0536d143b1:0x16fc478b0991a069!8m2!3d35.5553125!4d45.4169531?entry=ttu&amp;g_ep=EgoyMDI1MDEwNy4wIKXMDSoASAFQAw%3D%3D"
                target="_blank" className="text-sm font-medium hover:text-primary-active mb-px whitespace-nowrap">
                <span className="min-w-12 inline-block">{data.from}</span>
                <img src={toAbsoluteUrl('/media/app/link-icon.svg')} className='w-auto h-17 inline-block mx-2' alt="link-icon" />
              </a>
            </div>
          </div>
        </td> */}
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
        </td>
      </tr>
    </tbody>
  );
};

export default TaskItem;