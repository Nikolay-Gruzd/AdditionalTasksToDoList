type TaskListPropsType = {
    data: {
        title: string;
        tasks: Array<{
            taskId: number;
            title: string;
            isDone: boolean;
        }>;
        students: string[];
    }
}

export const TaskList = (props: TaskListPropsType) => {
    return (
        <div>
            <h1>{props.data.title}</h1>
            <ul>
                {props.data.tasks.map(el => {
                    return (
                        <li key={'tasks' + el.taskId}>
                            <span>{el.taskId}</span>
                            <span>{el.title}</span>
                            <span>{el.isDone}</span>
                        </li>
                    )
                })}
            </ul>

            <ul>
                {props.data.students.map(el => {
                    return <li key={el}>{el}</li>
                })}
            </ul>
        </div>
    )
}