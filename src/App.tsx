import { useState } from 'react';
import data from './data/data.json';
import { TableContainer } from './components/TableContainer/TableContainer';

function App() {
    const [tableData, setTableData] = useState(data);

    return (
        <div>
            <TableContainer data={tableData} onChange={setTableData} />
            <pre>{JSON.stringify(tableData, null, 2)}</pre>
        </div>
    );
}

export default App;
