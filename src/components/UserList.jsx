import { useEffect, useState } from "react";

function UserList(){

 const [users,setUsers]=useState([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState(null);

 const indianNames = [
  "Tejaswi Kumar",
  "Vyshnavi Goud",
  "Sravani Chowdary",
  "Naveen kumar",
  "Varalakshmi kumar",
  "Annapurna",
  "Venkateshwarlu",
  "Shyamala Rao",
  "Arshiya Tasleem",
  "Sushma Chowdary"
 ];

 useEffect(()=>{

  fetch("https://jsonplaceholder.typicode.com/users")
  .then(res=>res.json())
  .then(data=>{

    const updatedUsers = data.map((user,index)=>({
      ...user,
      name: indianNames[index]
    }));

    setUsers(updatedUsers);
    setLoading(false);

  })
  .catch(()=>{
    setError("Failed to load users");
    setLoading(false);
  });

 },[]);

 if(loading) return <p>Loading...</p>;
 if(error) return <p>{error}</p>;

 return(
  <div>
   <h2>Users API</h2>

   {users.map(user=>(
    <div className="card" key={user.id}>
     <p><b>Name:</b> {user.name}</p>
     <p><b>Email:</b> {user.email}</p>
     <p><b>Phone:</b> {user.phone}</p>
    </div>
   ))}

  </div>
 )
}

export default UserList;