import { useDroppable } from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";
import { FC } from "react";
import TaskItem from "./TaskItem";

interface ITaskList {
  title: string;
  tasks: string[];
}

const TaskList: FC<ITaskList> = (props) => {
  const { setNodeRef } = useDroppable({ id: props.title });

  return (
    <article className={"task-list-column"}>
      <h1>{props.title}</h1>
      <div className={"task-list-divider"} />
      <SortableContext id={props.title} items={props.tasks}>
        <ul ref={setNodeRef} className={"task-list"}>
          {props.tasks.map((task) => (
            <TaskItem key={task} data={task} />
          ))}
        </ul>
      </SortableContext>
    </article>
  );
};

export default TaskList;
