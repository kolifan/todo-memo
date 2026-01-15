import './App.css';
import {useState} from "react";
import Task from "./components/Task.tsx";
import {useCallback} from "react";
import {deleteByIndex, addByIndex, ediByIndex} from "./utils/constants.ts";

const App = () => {
    const [tasks, setTasks] = useState<string[]>([]);

    console.log(`App rendered`)

    const deleteTask = useCallback((index: number) => setTasks(deleteByIndex(index)), []);

    const ediTask = useCallback((index: number, text: string) => setTasks(ediByIndex(index, text)), []);

    const addTask = useCallback(() => setTasks(addByIndex('New task')), []);

    return (
        <div className={'field'}>
            <button onClick={addTask} className={'btn new'}>Add task</button>
            {tasks.map((t, i) => <Task key={i + 1} index={i} remove={deleteTask} edit={ediTask}>{t}</Task>)}
        </div>
    )
}

export default App
