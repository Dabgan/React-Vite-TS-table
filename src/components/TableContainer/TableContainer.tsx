import { useEffect } from 'react';
import type { TableData } from '../../types/types';
import { RowButton } from '../RowButton';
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
        return <RowButton handleChange={() => dispatch({ type: 'ADD', payload: { id: 0 } })}>+</RowButton>;
    }

    return (
        <>
            {state.map((row, index) => {
                return <TableRow key={index} index={index} row={row} dispatch={dispatch} />;
            })}
        </>
    );
};
