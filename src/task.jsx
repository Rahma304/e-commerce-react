
import { useState } from 'react'

export default function App() {
// import { BrowserRouter, Route, Routes } from 'react-router-dom'
 //function in react create variable that show in login and ui
 //i cant change counter al all only with my function setcounter
  const[counter,setcounter] =   useState(20);
  const increCounter =()=>{
              if(counter <30){
        setcounter(counter+1)
          }
          else alert("no")
  }
  const [userName,setName]=useState(false)
  return (
    <div className='flex gap-4 items-center'>
        <button className='bg-red-500' >-</button>
        <h1>the Counter Value is : {counter}</h1>
          <h1>User is : {userName ? "subscribe" : "Notsubscribe"}</h1>
        <button className='bg-green-500' onClick={()=>{
            increCounter();
          
         
        }}>+</button>
         
 
    {/* <BrowserRouter>
    <Routes>
      <Route path='/' element={}></Route>
    </Routes>
    </BrowserRouter>  */}
    </div>
  )
}