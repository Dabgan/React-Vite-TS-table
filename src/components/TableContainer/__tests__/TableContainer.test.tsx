import { render, screen } from '@testing-library/react';
import { TableContainer } from '../TableContainer';
import { mockData } from '../../../__tests__/mocks/tableDataMock';

const mockOnChange = vi.fn();

describe('TableContainer', () => {
    it('should render the correct number of rows', () => {
        render(<TableContainer data={mockData} onChange={mockOnChange} />);
        const rows = screen.getAllByRole('row');
        expect(rows.length).toBe(mockData.length);
    });

    it('should render the AddRowButton when no data is provided', () => {
        render(<TableContainer data={[]} onChange={mockOnChange} />);
        const button = screen.getByRole('button');
        expect(button).toBeInTheDocument();
    });
});
