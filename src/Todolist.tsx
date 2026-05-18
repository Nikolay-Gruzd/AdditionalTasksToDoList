import {ChangeEvent, KeyboardEvent, ReactNode, useRef} from 'react';
import {FilterValuesType} from './App';

type TaskType = {
    id: string
    title: string
    isDone: boolean
}

type PropsType = {
    title: string
    tasks: Array<TaskType>
    removeTask: (taskId: string) => void
    changeFilter: (value: FilterValuesType) => void
    addTask: (title: string) => void
    children: ReactNode
}

export const Todolist = (props: PropsType) => {
    //let [title, setTitle] = useState("")
    let titleRef = useRef('');
    let inputRef = useRef<HTMLInputElement>(null);

    // const addTask = () => {
    //   props.addTask(title);
    //   setTitle("");
    // }
    const addTask = () => {
        props.addTask(titleRef.current);
        titleRef.current = '';
        inputRef.current ? inputRef.current.value = '' : null;
    }

    // const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    //   setTitle(e.currentTarget.value)
    // }
    const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
        titleRef.current = e.currentTarget.value;
    }

    const onKeyPressHandler = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            addTask();
        }
    }


    const onAllClickHandler = () => props.changeFilter("all");
    const onActiveClickHandler = () => props.changeFilter("active");
    const onCompletedClickHandler = () => props.changeFilter("completed");

    return <div>
        <h3>{props.title}</h3>
        <div>
            {/*<input  value={title}*/}
            {/*        onChange={onChangeHandler}*/}
            {/*        onKeyPress={onKeyPressHandler}*/}
            {/*/>*/}
            <input  ref={inputRef}
                    onChange={onChangeHandler}
                    onKeyPress={onKeyPressHandler}
            />
            <button onClick={addTask}>+</button>
        </div>
        <ul>
            {
                props.tasks.map(t => {

                    const onClickHandler = () => props.removeTask(t.id)

                    return <li key={t.id}>
                        <input type="checkbox" checked={t.isDone}/>
                        <span>{t.title}</span>
                        <button onClick={onClickHandler}>x</button>
                    </li>
                })
            }
        </ul>
        <div>
            <button onClick={onAllClickHandler}>All</button>
            <button onClick={onActiveClickHandler}>Active</button>
            <button onClick={onCompletedClickHandler}>Completed</button>
        </div>
        {props.children}
    </div>
}
