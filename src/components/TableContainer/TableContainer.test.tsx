import { render, screen } from '@testing-library/react';
import { useState } from 'react';
import { TableContainer } from './TableContainer';
import { mockData } from '../../__tests__/mocks/tableDataMock';
import type { TableData } from '../../types/types';
import userEvent from '@testing-library/user-event';

const TestWrapper = ({ initialData }: { initialData: TableData[] }) => {
    const [data, setData] = useState(initialData);
    return <TableContainer data={data} onChange={setData} />;
};

const user = userEvent.setup();

describe('TableContainer', () => {
    it('should render the correct number of rows', () => {
        render(<TestWrapper initialData={mockData} />);
        const inputs = screen.getAllByRole('textbox');

        expect(inputs.length).toBe(mockData.length * 2);
    });

    it('should render the add button when no data is provided', () => {
        render(<TestWrapper initialData={[]} />);
        const button = screen.getByRole('button', { name: '+' });

        expect(button).toBeInTheDocument();
    });

    it('should add a new row when the add button is clicked', async () => {
        render(<TestWrapper initialData={mockData} />);
        expect(screen.getAllByRole('textbox').length).toBe(mockData.length * 2);

        const addButton = screen.getAllByRole('button', { name: '+' })[0];
        await user.click(addButton);

        expect(screen.getAllByRole('textbox').length).toBe((mockData.length + 1) * 2);
    });

    it('should delete a row when the delete button is clicked', async () => {
        render(<TestWrapper initialData={mockData} />);
        const initialKey = mockData[0].key;

        expect(screen.getByDisplayValue(initialKey)).toBeInTheDocument();

        const deleteButton = screen.getAllByRole('button', { name: '-' })[0];
        await user.click(deleteButton);

        expect(screen.queryByDisplayValue(initialKey)).not.toBeInTheDocument();
    });

    it('should update a key when its input is changed', async () => {
        render(<TestWrapper initialData={mockData} />);
        const keyInput = screen.getByDisplayValue(mockData[0].key);
        const newKey = 'new key';

        await user.clear(keyInput);
        await user.type(keyInput, newKey);

        expect(screen.getByDisplayValue(newKey)).toBeInTheDocument();
    });

    it('should update a value when its input is changed', async () => {
        render(<TestWrapper initialData={mockData} />);
        const valueInput = screen.getByDisplayValue(mockData[0].value);
        const newValue = 'new value';

        await user.clear(valueInput);
        await user.type(valueInput, newValue);

        expect(screen.getByDisplayValue(newValue)).toBeInTheDocument();
    });
});
