import react, { Fragment } from 'react';
import './UserStyle.css';
import Form from './Form'
import {useState, useEffect} from "react";
import Axios from 'axios';



function Users(){

    const [user, setUser]=useState([]);
     console.log("user", user)
   const fetchUsersData=async ()=>{
    try{
    const raw_data= await fetch("https://jsonplaceholder.typicode.com/users");
     const data= await raw_data.json();
    setUser(data);
    return data;
       }catch(e){
       console.log("error found", e);
       }
      
        
   };

   const view =(data)=>{
         
   }

   const add=()=>{
       
   }

   const removeItem=()=>{
 
   }

   const edit=()=>{

   }

   useEffect(()=>{
     fetchUsersData();
   }, [])


  return(
  <>
 <div className='header'><h3>User Management Dashboard
</h3><button className="add" >Add</button>
</div>

<input type="text"
 placeholder="Search..."
/> 
        
<div className='userList'>
    <table>
        <thead>
            
            <tr>
                <th>ID</th>
                 <th>First Name</th>
                  <th>Last Name</th>
                   <th>Email</th>
                    <th>Department</th>
                    <th><button className='button'>Edit</button></th>
                    <th><button>Delete</button></th>
            </tr>

        </thead>

        <tbody>
           {user.map((item)=>{
                return( <tr  key={item.id} className='row'>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.username}</td>
                <td>{item.email}</td>
                <td>{item.company.bs}</td>
                </tr>)
            })}
            
        </tbody>
    </table>
   </div> 



  <br/>
  <br/>

    <Form/>
        </>);

}


export default Users;