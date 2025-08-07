import type { TableData } from '../types/types';
import { RowButton } from './RowButton';

type TableRowProps = {
    handleAdd: (id: number) => void;
    handleDelete: (id: number) => void;
    handleEdit: (index: number, patch: Partial<TableData>) => void;
    index: number;
    row: TableData;
};

export const TableRow = ({ handleAdd, handleDelete, handleEdit, index, row }: TableRowProps) => {
    const { key, value } = row;
    return (
        <div>
            <input
                value={key}
                onChange={({ target }) => {
                    handleEdit(index, { key: target.value });
                }}
            />
            <input
                value={value}
                onChange={({ target }) => {
                    handleEdit(index, { value: target.value });
                }}
            />
            <RowButton handleClick={() => handleAdd(index)}>+</RowButton>
            <RowButton handleClick={() => handleDelete(index)}>-</RowButton>
        </div>
    );
};
