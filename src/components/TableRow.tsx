import type { Action } from '../hooks/useTableData';
import type { TableData } from '../types/types';
import { AddRowButton } from './AddRowButton';

type TableRowProps = {
    dispatch: React.Dispatch<Action>;
    index: number;
    row: TableData;
};

export const TableRow = ({ dispatch, index, row }: TableRowProps) => {
    const { key, value } = row;
    return (
        <tr>
            <td>
                <input
                    value={key}
                    onChange={({ target: { value } }) => {
                        dispatch({
                            type: 'EDIT',
                            payload: { inputValue: value, inputType: 'key', id: index },
                        });
                    }}
                />
            </td>
            <td>
                <input
                    value={value}
                    onChange={({ target: { value } }) => {
                        dispatch({
                            type: 'EDIT',
                            payload: { inputValue: value, inputType: 'value', id: index },
                        });
                    }}
                />
            </td>
            <td>
                <AddRowButton handleAdd={() => dispatch({ type: 'ADD', payload: { id: index } })} index={index} />
            </td>
            <td>
                <button type="button" onClick={() => dispatch({ type: 'DELETE', payload: { id: index } })}>
                    -
                </button>
            </td>
        </tr>
    );
};
