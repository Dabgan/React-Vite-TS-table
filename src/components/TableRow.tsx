import type { InputType } from '../hooks/useTableData';
import type { TableData } from '../types/types';
import { AddRowButton } from './AddRowButton';

type TableRowProps = {
    row: TableData;
    handleEdit: (inputValue: string, inputType: InputType, id: number) => void;
    handleDelete: (id: number) => void;
    handleAdd: (id: number) => void;
    index: number;
};

export const TableRow = ({ index, row, handleEdit, handleDelete, handleAdd }: TableRowProps) => {
    const { key, value } = row;
    return (
        <tr>
            <td>
                <input
                    value={key}
                    onChange={(e) => {
                        handleEdit(e.target.value, 'key', index);
                    }}
                />
            </td>
            <td>
                <input
                    value={value}
                    onChange={(e) => {
                        handleEdit(e.target.value, 'value', index);
                    }}
                />
            </td>
            <td>
                <AddRowButton handleAdd={handleAdd} index={index} />
            </td>
            <td>
                <button type="button" onClick={() => handleDelete(index)}>
                    -
                </button>
            </td>
        </tr>
    );
};
