import type { TableData } from '../../types/types';
import { RowButton } from '../RowButton';
import { TableRow } from '../TableRow';

type TableContainerProps = {
    data: TableData[];
    onChange: (data: TableData[]) => void;
};

export const TableContainer = ({ data, onChange }: TableContainerProps) => {
    const handleAdd = (index: number) => {
        onChange(data.toSpliced(index + 1, 0, { key: '', value: '' }));
    };

    const handleDelete = (index: number) => {
        onChange(data.toSpliced(index, 1));
    };

    const handleEdit = (index: number, patch: Partial<TableData>) => {
        const newData = { ...data[index], ...patch };
        onChange(data.toSpliced(index, 1, newData));
    };

    if (data.length === 0) {
        return <RowButton handleClick={() => handleAdd(0)}>+</RowButton>;
    }

    return (
        <>
            {data.map((row, index) => {
                return (
                    <TableRow
                        key={index}
                        index={index}
                        row={row}
                        handleAdd={handleAdd}
                        handleDelete={handleDelete}
                        handleEdit={handleEdit}
                    />
                );
            })}
        </>
    );
};
