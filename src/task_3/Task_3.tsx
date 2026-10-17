import {ChangeEvent, ReactNode, useState} from 'react';
import { SlowComponent } from './slowComponent/SlowComponent';

const Wrapper = ( { children }: { children: ReactNode } ) => {
    const [value, setValue] = useState('');

    const onChange = (event: ChangeEvent<HTMLInputElement>) => setValue(event.currentTarget.value)

    return (
        <div>
            <div>Лагает когда изменяется value</div>
            <input type="text" value={value} onChange={onChange} />
            { children }
        </div>
    );
}

export const Task_3 = () => {
    return (
        <Wrapper>
            <SlowComponent />
        </Wrapper>
    )
};
