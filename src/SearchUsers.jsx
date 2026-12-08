import {useState} from 'react'
import './SearchUsers.css';

function SearchUsers({users}){
  const [input,setInput] = useState("");

   const names = users.filter((user)=>{
    return user.toLowerCase().includes(input.toLowerCase());
   });
  
  function handle(event){
    setInput(event.target.value);
  }

  function clearSearch(){
    setInput('');
  }



  return (
    
    <div className = "container">
      <div className='search-box'>
        <h1>Search Users</h1>
        <p>Find your users easily</p>
        <input onChange={handle} placeholder='Enter Users Names' value={input} />
        <button onClick={clearSearch}>Clear Search</button>
      
    <div className='user-list'>
    { names.length === 0? (<p className= "no-users">No users found</p>):
      (names.map((user,index)=>{
        return (<div className='user-card' key={index}>{user}</div>);
      }))
    }
  </div>
  </div>
  </div>
    

  );
  

}
export default SearchUsers;