import {ChangeEvent, FC, memo, useCallback, useState} from 'react'

const CONTAINER_STYLES = {display: 'flex', flexDirection: 'column', gap: 10}

type PropsType = {
  value: string,
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
}

export const Task_1 = () => {
  console.log('Task_1 rendered');

  return (
    <div style={{...CONTAINER_STYLES} as any}>
      <Form />
      <Title title="Я title" />
    </div>
  )
}

const Form = memo( () => {
  console.log('Form rendered')
  const [value, setValue] = useState('');

  const handleChange = useCallback( (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.currentTarget.value);
  }, [])

  return (
      <Input value={value} onChange={handleChange} />
  )
} )

const Title = memo( (props: { title: string }) => {
  console.log('Title rendered')
  return(
      <h3>{props.title}</h3>
  )
} )

const Input: FC<PropsType> = memo( ({value, onChange}) => {
  console.log('Input rendered')
  return (
    <input type="text" placeholder="Placeholder" value={value} onChange={onChange} />
  )
} )
