import { useState } from "react";
function StateDemo(){
    let [counter, setCounter] = useState(0);
    let [marks,setMarks]=useState([90,80,70]);
    let [user,setUser]=useState({name:"hod"});
    const inc = () => {
        setCounter(counter + 1);
    }
        const dec=()=>{
            setCounter(counter-1)
        }
const reset=()=>{
    setCounter(0);

}
// delete marks from end of array 
// update marks state by inserting elements at begining and ending and in between with index 

const addMarks=()=>{
    setMarks([...marks,123] );
}
const updateUser=()=>{
    setUser({...user,city:"hyd"});
}
// delete mark
const deleteMark=(index)=>{
let r=marks.filter((m,i)=>i!==index);
setMarks(r);
}
const deleteProp=()=>{
    let re=user.filter((m,i)=>m==="hyd");
    setUser(re)
}
    return (
        <div className="bg-white text-center m-11 border-2">
            <h1 className="text-4xl text-red-600">State Demo</h1>
            <p className="text-2xl">Counter: {counter}</p>
            <button onClick={inc} className=" rounded-2xl text-3xl bg-blue-500 text-white p-2 rounded">Increment</button>
            <button onClick={dec} className=" rounded-2xl text-3xl bg-red-500 text-white p-2 rounded ml-4">Decrement</button>
            <button onClick={reset} className=" rounded-2xl text-3xl bg-green-500 text-white p-2 rounded ml-4">Reset</button>
            <button onClick={addMarks} className=" rounded-2xl text-3xl bg-yellow-500 text-white p-2 rounded ml-4">Add Marks</button>
            <p className="text-2xl">Marks: {marks}</p>
        {

           marks.map((m,index)=>{
           <p key={index}>{m}</p>
           })   
        }

    <p>user det</p>
    <button onClick={deleteProp} className="rounded-2xl text-3xl bg-emerald-500 text-white p-2 rounded ml-4">delete prop </button>
    <p>Name: {user.name}</p>
    <button onClick={updateUser} className=" rounded-2xl text-3xl bg-purple-500 text-white p-2 rounded ml-4">Update User</button>

     {
        Object.values(user).map((v,index)=><p>{v}</p>)
     }
     <button onClick={deleteMark} className="roundex-2xl text-3xl bg-amber-300 text-white p-2 rounded ml-4" >delete mark </button>
        </div> 
    )
}
export default StateDemo; 