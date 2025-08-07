import { renderHook, act } from '@testing-library/react';
import { useTableData } from '../useTableData';
import { mockData } from '../../__tests__/mocks/tableDataMock';

describe('useTableData', () => {
    it('should initialize with provided data', () => {
        const { result } = renderHook(() => useTableData(mockData));
        expect(result.current.state).toEqual(mockData);
    });

    it('should add a new row, when ADD action is dispatched', () => {
        const { result } = renderHook(() => useTableData(mockData));

        act(() => {
            result.current.dispatch({ type: 'ADD', payload: { id: 0 } });
        });

        expect(result.current.state.length).toBe(3);
        expect(result.current.state[1]).toEqual({ key: '', value: '' });
    });

    it('should delete a row, when DELETE action is dispatched', () => {
        const { result } = renderHook(() => useTableData(mockData));

        act(() => {
            result.current.dispatch({ type: 'DELETE', payload: { id: 0 } });
        });

        expect(result.current.state.length).toBe(1);
        expect(result.current.state[0]).toEqual({ key: 'key2', value: 'value2' });
    });

    it('should edit a row, when EDIT action is dispatched', () => {
        const { result } = renderHook(() => useTableData(mockData));

        act(() => {
            result.current.dispatch({ type: 'EDIT', payload: { inputValue: 'newKey', inputType: 'key', id: 0 } });
        });
        expect(result.current.state[0].key).toBe('newKey');

        act(() => {
            result.current.dispatch({ type: 'EDIT', payload: { inputValue: 'newValue', inputType: 'value', id: 0 } });
        });

        expect(result.current.state[0].value).toBe('newValue');
        expect(result.current.state[0].key).toBe('newKey');
    });
});
