import { useEffect } from 'react';
import type { TableData } from '../types/types';
import { AddRowButton } from './AddRowButton';
import { TableRow } from './TableRow';
import { useTableData } from '../hooks/useTableData';

type TableContainerProps = {
    data: TableData[];
    onChange: (data: TableData[]) => void;
};

export const TableContainer = ({ data, onChange }: TableContainerProps) => {
    const { state, handleAdd, handleDelete, handleEdit } = useTableData(data);

    // sync state with parent
    useEffect(() => {
        onChange(state);
    }, [state, onChange]);

    if (state.length === 0) {
        return <AddRowButton handleAdd={handleAdd} index={0} />;
    }

    return (
        <>
            <table>
                <tbody>
                    {state.map((row, index) => {
                        return (
                            <TableRow
                                key={index}
                                index={index}
                                row={row}
                                handleEdit={handleEdit}
                                handleDelete={handleDelete}
                                handleAdd={handleAdd}
                            />
                        );
                    })}
                </tbody>
            </table>
        </>
    );
};
