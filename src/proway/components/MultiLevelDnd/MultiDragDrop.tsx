import { DndContext, DragEndEvent, DragOverEvent } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { useState } from "react";
import "./index.css";
import TaskList from "./TaskList";
import { Grid } from "../Grid";
import { Container } from "@/components";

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
    courierZone: "In-City",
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
    courierZone: "In-City",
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
    courierZone: "In-City",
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
    courierZone: "In-City",
    from: "Erbil",
    to: "Dunok",
  },
  {
    id: 5,
    operationID: "01-156-28",
    orderId: "02-216-45",
    orderDate: "24-10-2024",
    collectionRequired: "No",
    collectionID: "01-256-88",
    dimensions: "10 x 11 x 12",
    weight: "14 kg",
    courierZone: "In-City",
    from: "Erbil",
    to: "Dunok",

  },
  {
    id: 6,
    operationID: "02-123-68",
    orderId: "03-256-66",
    orderDate: "24-10-2024",
    collectionRequired: "Yes",
    collectionID: "01-256-88",
    dimensions: "10 x 13 x 12",
    weight: "15 kg",
    courierZone: "In-City",
    from: "Erbil",
    to: "Dunok",
  },
  {
    id: 7,
    operationID: "03-426-58",
    orderId: "01-256-77",
    orderDate: "24-10-2024",
    collectionRequired: "No",
    collectionID: "01-256-88",
    dimensions: "10 x 14 x 12",
    weight: "16 kg",
    courierZone: "In-City",
    from: "Erbil",
    to: "Dunok",
  },
  {
    id: 8,
    operationID: "04-553-55",
    orderId: "01-111-88",
    orderDate: "10-10-2024",
    collectionRequired: "Yes",
    collectionID: "01-256-88",
    dimensions: "10 x 15 x 12",
    weight: "18 kg",
    courierZone: "In-City",
    from: "Erbil",
    to: "Dunok",
  }
]

const dataList2: any = [
  {
    id: 9,
    operationID: "01-156-28",
    orderId: "02-216-45",
    orderDate: "24-10-2024",
    collectionRequired: "No",
    collectionID: "01-256-88",
    dimensions: "10 x 11 x 12",
    weight: "14 kg",
    courierZone: "In-City",
    from: "Erbil",
    to: "Dunok",

  },
  {
    id: 10,
    operationID: "02-123-68",
    orderId: "03-256-66",
    orderDate: "24-10-2024",
    collectionRequired: "Yes",
    collectionID: "01-256-88",
    dimensions: "10 x 13 x 12",
    weight: "15 kg",
    courierZone: "In-City",
    from: "Erbil",
    to: "Dunok",
  },
  {
    id: 11,
    operationID: "03-426-58",
    orderId: "01-256-77",
    orderDate: "24-10-2024",
    collectionRequired: "No",
    collectionID: "01-256-88",
    dimensions: "10 x 14 x 12",
    weight: "16 kg",
    courierZone: "In-City",
    from: "Erbil",
    to: "Dunok",
  },
]

const MultiDragDrop = () => {
  const [taskList, setTaskList] = useState<ITaskList>({
    table1: [...dataList],
    table2: [...dataList2]
  });

  const dragEndHandler = (e: DragEndEvent) => {
    
    const { active, over } = e;
    // Check if item is drag into unknown area
    if (!over || !active.data.current || !over.data.current) return;

    // Check if item position is the same
    if (active.id === over.id) return;

    // Check if item is moved outside of the column
    if (
      active.data.current.sortable?.containerId !==
      over.data.current.sortable?.containerId
    )
      return;

    // Sort the items list order based on item target position
    const containerName = active.data.current.sortable?.containerId;

    setTaskList((taskList) => {
      const temp = { ...taskList };
      if (!over) return temp;
      let activeId: any = active.id
      let overId: any = over!.id
      // const oldIdx = temp[containerName].indexOf(activeId);
      // const newIdx = temp[containerName].indexOf(overId);

      const getTaskPos: any = (id: number, list:any) => list.findIndex((task: any) => task.id === id);
      let dataList: any = temp[containerName]
      const oldIdx: any = getTaskPos(activeId, dataList);
      const newIdx: any = getTaskPos(overId, dataList);

      temp[containerName] = arrayMove(temp[containerName], oldIdx, newIdx);
      return temp;
    });
  };

  const dragOverHandler = (e: DragOverEvent) => {
  
    // Check if item is drag into unknown area
    if (!e.over) return;

    let activeId: any = e.active.id
    let overId: any = e.over!.id

    // Get the initial and target sortable list name
    const initialContainer = e.active.data.current?.sortable?.containerId;
    const targetContainer = e.over.data.current?.sortable?.containerId;
    // if there are none initial sortable list name, then item is not sortable item
    if (!initialContainer) return;


    // Order the item list based on target item position
    setTaskList((taskList) => {
      const temp = { ...taskList };
      // If there are no target container then item is moved into a droppable zone
      // droppable = whole area of the sortable list (works when the sortable list is empty)

      if (!targetContainer) {

        // If item is already there then don't re-added it
        if (taskList[overId].includes(activeId)) return temp;
        // console.log(temp[initialContainer], "temp[initialContainer]", initialContainer)

        let newTempObj: any = temp[initialContainer].find(
          (task: any) => task.id === activeId
        );
        // Add item to it's target container which the droppable zone belongs to
        temp[overId].push(newTempObj);

        // Remove item from it's initial container
        temp[initialContainer] = temp[initialContainer].filter(
          (task: any) => task.id !== activeId
        );

        return temp;
      }


      // If the item is drag around in the same container then just reorder the list
      if (initialContainer === targetContainer) {
        const oldIdx = temp[initialContainer].map((val: any) => val.id).indexOf(activeId);

        const newIdx = temp[initialContainer].map((val: any) => val.id).indexOf(overId);

        temp[initialContainer] = arrayMove(
          temp[initialContainer],
          oldIdx,
          newIdx
        );

      } else {

        // If the item is drag into another different container
        // Add item to it's target container

        let newTempObj: any = temp[targetContainer].find(
          (task: any) => task.id === overId
        );
        // Add item to it's target container which the droppable zone belongs to
        temp[targetContainer].push(newTempObj);

        // Remove item from it's initial container
        temp[initialContainer] = temp[initialContainer].filter(
          (task: any) => task.id !== activeId
        );

        // const newIdx = temp[targetContainer].map((val: any) => val.id).indexOf(overId);
        // console.log(newIdx, "newIdx")

        // temp[targetContainer].splice(newIdx, 0, activeId);
      }

      return temp;
    });
  };

  return (
    // Attach the dragEnd and dragOver event listeners
    <Container>
      <DndContext onDragEnd={dragEndHandler} onDragOver={dragOverHandler}>
        <Grid gap='2' lgGap='2' mdCol='1' lgCol='2' xlCol='2' className="overflow-x-auto">
          {Object.keys(taskList).map((keyVal: any, i: number) => {
            return (
              <TaskList index={i} title={keyVal} tasks={taskList[keyVal]} />
            )
          })}
        </Grid>
        {/* </section> */}
        {/* </main> */}
      </DndContext>
    </Container>
  );
};

export default MultiDragDrop;
