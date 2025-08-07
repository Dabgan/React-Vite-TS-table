import { useReducer } from 'react';
import type { TableData } from '../types/types';

export type InputType = 'key' | 'value';

export type Action =
    | { type: 'ADD'; payload: { id: number } }
    | { type: 'DELETE'; payload: { id: number } }
    | { type: 'EDIT'; payload: { inputValue: string; inputType: InputType; id: number } };

const reducer = (state: TableData[], action: Action) => {
    const { id } = action.payload;
    switch (action.type) {
        case 'EDIT':
            return state.map((row, index) => {
                const { inputType, inputValue } = action.payload;
                return index === id ? { ...row, [inputType]: inputValue } : row;
            });
        case 'ADD': {
            const newRow = {
                key: '',
                value: '',
            };
            return state.toSpliced(id + 1, 0, newRow);
        }
        case 'DELETE': {
            return state.filter((_, index) => {
                return index !== id;
            });
        }
        default:
            return state;
    }
};

export const useTableData = (data: TableData[]) => {
    const [state, dispatch] = useReducer(reducer, data);

    const handleAdd = (id: number) => {
        dispatch({ type: 'ADD', payload: { id } });
    };

    const handleDelete = (id: number) => {
        dispatch({ type: 'DELETE', payload: { id } });
    };

    const handleEdit = (inputValue: string, inputType: InputType, id: number) => {
        dispatch({ type: 'EDIT', payload: { inputValue, inputType, id } });
    };

    return { state, handleAdd, handleDelete, handleEdit };
};
