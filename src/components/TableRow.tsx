import type { Action } from '../hooks/useTableData';
import type { TableData } from '../types/types';
import { RowButton } from './RowButton';

type TableRowProps = {
    dispatch: React.Dispatch<Action>;
    index: number;
    row: TableData;
};

export const TableRow = ({ dispatch, index, row }: TableRowProps) => {
    const { key, value } = row;
    return (
        <div role="row">
            <input
                value={key}
                onChange={({ target: { value } }) => {
                    dispatch({
                        type: 'EDIT',
                        payload: { inputValue: value, inputType: 'key', id: index },
                    });
                }}
            />

            <input
                value={value}
                onChange={({ target: { value } }) => {
                    dispatch({
                        type: 'EDIT',
                        payload: { inputValue: value, inputType: 'value', id: index },
                    });
                }}
            />

            <RowButton handleChange={() => dispatch({ type: 'ADD', payload: { id: index } })}>+</RowButton>
            <RowButton handleChange={() => dispatch({ type: 'DELETE', payload: { id: index } })}>-</RowButton>
        </div>
    );
};
