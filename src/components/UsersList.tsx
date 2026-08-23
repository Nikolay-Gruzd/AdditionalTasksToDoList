import {FC, memo} from 'react';
import {User} from './User';
import {UserType} from "../types";

type PropsType = {
  users: UserType[];
};

export const UsersList: FC<PropsType> = memo(({users}) => {
  debugger
  return (
    <>
      {users.map(({id, name}) => <User key={id} id={id} name={name} />)}
    </>
  );
});
