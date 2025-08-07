import { useEffect } from 'react';
import type { TableData } from '../../types/types';
import { AddRowButton } from '../AddRowButton';
import { TableRow } from '../TableRow';
import { useTableData } from '../../hooks/useTableData';

type TableContainerProps = {
    data: TableData[];
    onChange: (data: TableData[]) => void;
};

export const TableContainer = ({ data, onChange }: TableContainerProps) => {
    const { state, dispatch } = useTableData(data);

    // sync state with parent
    useEffect(() => {
        onChange(state);
    }, [state, onChange]);

    if (state.length === 0) {
        return <AddRowButton handleAdd={() => dispatch({ type: 'ADD', payload: { id: 0 } })} index={0} />;
    }

    return (
        <>
            <table>
                <tbody>
                    {state.map((row, index) => {
                        return <TableRow key={index} index={index} row={row} dispatch={dispatch} />;
                    })}
                </tbody>
            </table>
        </>
    );
};
