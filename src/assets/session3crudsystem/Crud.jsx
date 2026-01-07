import { useState } from "react";

export default function Crud(){
    const[counter,setcounter] =   useState(20);
      const [phones, setPhones] = useState([
    { name: 'iPhone x', price: 450, qty: 3 },
    { name: 'iPhone 11', price: 500, qty: 7 },
    { name: 'iPhone 12', price: 600, qty: 10 },
  ]);
  const addPhone=()=>{
   let phone=
    {
      name: prompt('Please Enter NEw Phone Name'),
      price: +prompt('Please Enter New Phone Price'),
      qty: +prompt('Please Enter New Phone Qty'),
    }
    let copy = [...phones];
    copy.push(phone);
    setPhones(copy)
   
  }

  const removePhone=()=>{
    let index = +prompt("please enter index of phone you need to remove");
    let copy=[...phones];
    copy.splice(index,1)
    setPhones(copy)
  }
  const updatePhone = () => {
  const index = +prompt("Enter index of phone to update");

  const name = prompt("Enter new phone name");
  const price = +prompt("Enter new phone price");
  const qty = +prompt("Enter new phone qty");

  const copy = [...phones];

  copy[index] = {
    name,
    price,
    qty
  };

  setPhones(copy);
};

}