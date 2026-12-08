import SearchUsers from './SearchUsers';
import { useState } from 'react'


function App() {
  const [users, setUsers] = useState([
    'John','Ramesh','Star','Mahesh','Simon','Tata'
  ]);

  return (
    <>
    < SearchUsers  users={users}  />
    </>
  );
}

export default App
