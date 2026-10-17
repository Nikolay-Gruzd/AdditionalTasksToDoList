import {ChangeEvent, useState} from 'react';
import {SlowComponent} from './slowComponent/SlowComponent';

export const Task_3 = () => {
    return (
        <div>
            <div>Лагает когда изменяется value</div>
            <Input />
            <SlowComponent/>
        </div>
    );
};

const Input = () => {
    const [value, setValue] = useState('');

    const onChange = (event: ChangeEvent<HTMLInputElement>) => setValue(event.currentTarget.value);

    return <input type="text" value={value} onChange={onChange}/>
}