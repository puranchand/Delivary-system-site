import { DndContext, DragEndEvent, DragOverEvent } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { useState } from "react";
import "./index.css";
import TaskList from "./TaskList";

interface ITaskList {
  [key: string]: string[];
}

const dataList: any = [
    {
        id: 1,
        operationID: "01-156-28",
        orderId: "02-216-45",
        orderDate: "24-10-2024",
        collectionRequired: "No",
        collectionID: "01-256-88",
        dimensions: "10 x 11 x 12",
        weight: "14 kg",
        carrierZone: "In-City",
        from: "Erbil",
        to: "Dunok",

    },
    {
        id: 2,
        operationID: "02-123-68",
        orderId: "03-256-66",
        orderDate: "24-10-2024",
        collectionRequired: "Yes",
        collectionID: "01-256-88",
        dimensions: "10 x 13 x 12",
        weight: "15 kg",
        carrierZone: "In-City",
        from: "Erbil",
        to: "Dunok",
    },
    {
        id: 3,
        operationID: "03-426-58",
        orderId: "01-256-77",
        orderDate: "24-10-2024",
        collectionRequired: "No",
        collectionID: "01-256-88",
        dimensions: "10 x 14 x 12",
        weight: "16 kg",
        carrierZone: "In-City",
        from: "Erbil",
        to: "Dunok",
    },
    {
        id: 4,
        operationID: "04-553-55",
        orderId: "01-111-88",
        orderDate: "10-10-2024",
        collectionRequired: "Yes",
        collectionID: "01-256-88",
        dimensions: "10 x 15 x 12",
        weight: "18 kg",
        carrierZone: "In-City",
        from: "Erbil",
        to: "Dunok",
    }
]

const MultiDragDrop = () => {
  const [taskList, setTaskList] = useState<ITaskList>({
    table1: [...dataList],
    table2: []
  });

  console.log(taskList, "taskList===>")

  const dragEndHandler = (e: DragEndEvent) => {
    // Check if item is drag into unknown area
    if (!e.over || !e.active.data.current || !e.over.data.current) return;

    // Check if item position is the same
    if (e.active.id === e.over.id) return;

    // Check if item is moved outside of the column
    if (
      e.active.data.current.sortable.containerId !==
      e.over.data.current.sortable.containerId
    )
      return;

    // Sort the items list order based on item target position
    const containerName = e.active.data.current.sortable.containerId;
    console.log("arrayMove1")
    console.log(containerName, "09009")
    setTaskList((taskList) => {
        console.log(taskList, "----->66")
      const temp = { ...taskList };
      if (!e.over) return temp;
      const oldIdx = temp[containerName].indexOf(e.active.id.toString());
      const newIdx = temp[containerName].indexOf(e.over.id.toString());
      temp[containerName] = arrayMove(temp[containerName], oldIdx, newIdx);
      return temp;
    });
  };

//   const getTaskPos = (id: number) => tasks.findIndex((task: any) => task.id === id);
  
//       const handleDragEnd = (event: any) => {
//           const { active, over } = event;
  
//           if (active.id === over.id) return;
  
//           setTasks((tasks: any) => {
//               const originalPos = getTaskPos(active.id);
//               const newPos = getTaskPos(over.id);
//               return arrayMove(tasks, originalPos, newPos);
//           });
//       };

  const dragOverHandler = (e: DragOverEvent) => {
    // Check if item is drag into unknown area
    if (!e.over) return;

    // Get the initial and target sortable list name
    const initialContainer = e.active.data.current?.sortable?.containerId;
    const targetContainer = e.over.data.current?.sortable?.containerId;
    console.log(initialContainer, "initialContainer")
    console.log(targetContainer, "targetContainer")
    // if there are none initial sortable list name, then item is not sortable item
    if (!initialContainer) return;


    // Order the item list based on target item position
    setTaskList((taskList) => {
      const temp = { ...taskList };
        console.log(temp, "temp----====>", taskList[e.over!.id])
      // If there are no target container then item is moved into a droppable zone
      // droppable = whole area of the sortable list (works when the sortable list is empty)
      if (!targetContainer) {
        // If item is already there then don't re-added it
        if (taskList[e.over!.id].includes(e.active.id.toString())) return temp;

        // Remove item from it's initial container
        temp[initialContainer] = temp[initialContainer].filter(
          (task) => task !== e.active.id.toString()
        );

        // Add item to it's target container which the droppable zone belongs to
        temp[e.over!.id].push(e.active.id.toString());

        return temp;
      }

      // If the item is drag around in the same container then just reorder the list
      if (initialContainer === targetContainer) {
        const oldIdx = temp[initialContainer].indexOf(e.active.id.toString());
        const newIdx = temp[initialContainer].indexOf(e.over!.id.toString());
        temp[initialContainer] = arrayMove(
          temp[initialContainer],
          oldIdx,
          newIdx
        );
        console.log("arrayMove2")
      } else {
        // If the item is drag into another different container

        // Remove item from it's initial container
        temp[initialContainer] = temp[initialContainer].filter(
          (task) => task !== e.active.id.toString()
        );

        // Add item to it's target container
        const newIdx = temp[targetContainer].indexOf(e.over!.id.toString());
        temp[targetContainer].splice(newIdx, 0, e.active.id.toString());
      }

      return temp;
    });
  };

  return (
    // Attach the dragEnd and dragOver event listeners
    <DndContext onDragEnd={dragEndHandler} onDragOver={dragOverHandler}>
      <main className={"milti-main"}>
        {/* <h1>Multi Sortable List</h1> */}
        <section className={"milti-container"}>
          {Object.keys(taskList).map((key) => {
            console.log(taskList[key], "909090")
            return (
            <TaskList key={key} title={key} tasks={taskList[key]} />
          )})}
        </section>
      </main>
    </DndContext>
  );
};

export default MultiDragDrop;
