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
            return state.toSpliced(id, 1, { ...state[id], [action.payload.inputType]: action.payload.inputValue });
        case 'ADD': {
            return state.toSpliced(id + 1, 0, {
                key: '',
                value: '',
            });
        }
        case 'DELETE': {
            return state.toSpliced(id, 1);
        }
        default:
            return state;
    }
};

export const useTableData = (data: TableData[]) => {
    const [state, dispatch] = useReducer(reducer, data);

    return { state, dispatch };
};
