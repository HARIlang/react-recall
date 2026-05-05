import { useState } from "react";

const Counter = () => {

  const [count,setCount] = useState(0) // setting the usestate

  return (<>
  
  <div >
      
      <fieldset style={{width:'30%'}}>
        <legend>simple-counter</legend>
             <input type="text" value={count} style={{width:"20px"}} disabled />
            <button onClick={()=>setCount(count +1)}>increment</button>  
            <button onClick={()=>setCount(count -1)}>decrement</button> 
            <button onClick={()=>setCount(0)}>reset</button> 
      </fieldset>

  </div>


  </>);
};

export default Counter;
