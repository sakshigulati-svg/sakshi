import { useState } from "react";
function Contact(){

const [formData,setFormData] = useState(
{
name: "",
email:"",
message:""

}
);


const handleChange = (e) =>{

setFormData(
{
...formData,[e.target.name]
:e.target.value
}

)

};


const handleSubmit = (e) =>{

 e.preventDefault();
    console.log("Form Data:", formData);
    alert("Message Sent ✅");




};


return(

<div className="container mt-4">

<h2 className="text-center mb-4">
    Contact Us For Query
</h2>

<form onSubmit={handleSubmit}
className="w-50 mx-auto border p-4 shadow rounded"
>

<div className="mb-3">
<label htmlFor="">Name </label>
<input type="text"
name="name"
className="form-control"
value={formData.name}
onChange={handleChange}
required
/>
</div>



<div className="mb-3">
<label htmlFor="">Email </label>
<input type="text"
name="email"
className="form-control"
value={formData.email}
onChange={handleChange}
required
/>
</div>




<div className="mb-3">
<label htmlFor="">Message</label>
<input type="text"
name="message"
className="form-control"
value={formData.message}
onChange={handleChange}
required
/>
</div>

    <button type="submit" className="btn btn-primary w-100">
          Send Message
        </button>





</form>













</div>

)
















}


export default Contact;