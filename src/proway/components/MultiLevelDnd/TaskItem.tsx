import { useSortable } from "@dnd-kit/sortable";
import { FC } from "react";
import styles from "./TaskItem.module.css";
import { CSS } from "@dnd-kit/utilities";

interface ITaskItem {
  title: string;
}

const TaskItem = (props:any) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id: props.data.id
    });
  return (
    <li
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={{
        transform: CSS.Transform.toString(transform),
        transition: transition
      }}
      className={"task-list-item"}
    >
      {props.data.operationID}
    </li>
  );
};

export default TaskItem;
