import React, { useState } from 'react';
function Aument(){
        const [variable1, setactualizar]=useState(0)
    return (
    <div>
        <p> se aumento {variable1} </p>
        <button onClick={()=>setactualizar(variable1+1)}>Dale click
        </button>
    </div>
    
    ); 
}
export default Aument