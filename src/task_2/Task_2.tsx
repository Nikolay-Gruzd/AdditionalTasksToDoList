import {FC, memo, useCallback, useState} from 'react';

const FIRST_BUTTON_BACKGROUND = {background: 'tomato'};
const CONTAINER_STYLES = {display: 'flex', flexDirection: 'column', gap: 10};
const BUTTON_STYLES = {border: 'none', outline: 'none', color: 'white', borderRadius: 5};

type PropsType = { isChecked: boolean, onSetIsChecked: () => void };

export const Task_2 = () => {
    const [firstCount, setFirstCount] = useState(0);
    const [isChecked, setIsChecked] = useState(false);

    const handleSetIsChecked = useCallback( () => setIsChecked(prev => !prev), [] )

    const handlePlusCountValueClick = useCallback( () => setFirstCount(prev => prev + 1), [] )

    return (
        <div style={{...CONTAINER_STYLES} as any}>
            <div>{`Счётчик равен: ${firstCount}`}</div>
            <Button onPlusCountValueClick={handlePlusCountValueClick}/>
            <Checkbox isChecked={isChecked} onSetIsChecked={handleSetIsChecked}/>
        </div>
    );
};

export const Button: FC<{ onPlusCountValueClick: () => void }> = memo( ({onPlusCountValueClick}) => {
    console.log('Button rendered')
    return (
        <div>
            <button
                style={{...FIRST_BUTTON_BACKGROUND, ...BUTTON_STYLES}}
                onClick={onPlusCountValueClick}
            >
                Plus first counter
            </button>
        </div>
    )
} )

export const Checkbox: FC<PropsType> = memo( ({isChecked, onSetIsChecked}) => {
    console.log('Checkbox rendered')
    return (
        <input type="checkbox" checked={isChecked} onChange={onSetIsChecked}/>
    );
} )

// при нажатии на компонент Button, Checkbox компонент не должен перерисовываться
// при нажатии на компонент Checkbox, Button компонент не должен перерисовываться