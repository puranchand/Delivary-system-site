import React, { useState } from "react";
import { closestCorners, DndContext, KeyboardSensor, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { Column } from "./Column";
import "./index.css";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { Container } from "@/components";

const taskList: any = [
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
        operationID: "01-123-68",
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
        operationID: "01-426-58",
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
        operationID: "01-553-55",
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


const DragDrop = (props: any) => {

    const [tasks, setTasks] = useState(props.data ? props.data : taskList);

    const addTask = (title: string) => {
        setTasks((tasks: any) => [...tasks, { id: tasks.length + 1, title }]);
    };

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const getTaskPos = (id: number) => tasks.findIndex((task: any) => task.id === id);

    const handleDragEnd = (event: any) => {
        const { active, over } = event;

        if (active.id === over.id) return;

        setTasks((tasks: any) => {
            const originalPos = getTaskPos(active.id);
            console.log(originalPos, "originalPos")
            const newPos = getTaskPos(over.id);
            console.log(newPos, "newPos")
            console.log(arrayMove(tasks, originalPos, newPos), "move2")
            return arrayMove(tasks, originalPos, newPos);
        });
    };

    return (
        // <Container>
            <DndContext
                sensors={sensors}
                collisionDetection={closestCorners}
                onDragEnd={handleDragEnd}
            >
                <Column id="toDo" tasks={tasks} />
            </DndContext>
        // </Container>
    )
}

export default DragDrop;