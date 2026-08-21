import {v1} from 'uuid';
import {FilterValuesType, TodolistType} from "../App";


export type AddTodolistActionType = ReturnType<typeof addTodolistAC>


export const АDD_TODOLIST = 'АDD-TODOLIST'

type ActionsType = AddTodolistActionType

const initialState: Array<TodolistType> = []

export const todolistsReducer = (state: Array<TodolistType> = initialState, action: ActionsType): Array<TodolistType> => {
    debugger
    switch (action.type) {
        case АDD_TODOLIST: {
            return [{
                id: action.todolistId,
                title: action.title,
                filter: 'all'
            }, ...state]
        }
        default:
            return state;
    }
}


export const addTodolistAC = (title: string) => ({ type: АDD_TODOLIST, title: title, todolistId: v1()})

