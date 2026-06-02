import { useState } from "react";
import {Button,Card,Container} from "react-bootstrap";

function Counter(){
const [count,setCount] = useState(0);

return(

<Container className="d-flex justify-content-center mt-5">
<Card

className="text-center shadow-lg p-5 rounded-4"
style={{width:'auto'}}

>
<h2 className="mb-3">Counter App 🔢</h2>

<h1 style={{fontSize:'1rem',fontWeight:"bolder"}}>

    {count}
</h1>
<Button variant="danger" className="mb-4"
onClick={()=>setCount(count-1)}
>
-
</Button>

<Button variant="secondary"  className="mb-4"
onClick={()=>setCount(0)}
>

    Reset Button
</Button>


<Button

variant="success"  className="mb-4"
onClick={()=>setCount(count+1)}

>
    +
</Button>
</Card>
</Container>

);

}

export default Counter;