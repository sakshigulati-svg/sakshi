import { useRef } from "react";

function RegistrationForm() {
  const nameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();

  const handleSubmit = (e) => {   
    e.preventDefault(); // fixed typo

    const data = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value,
    };

    console.log("Submitted Data:", data); 

    // Clear fields after submit
    nameRef.current.value = "";
    emailRef.current.value = "";
    passwordRef.current.value = "";
  };

  return (
    <div className="container  fs-5  text-center">
      <h2 className="mb-5">Registration Form</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-5">
          <label className="me-4" htmlFor="name">Name</label> 
          <input type="text" id="name" ref={nameRef} placeholder="Enter your name" required />
        </div>

        <div className="mb-5 ">
          <label className="me-4" htmlFor="email">Email</label>
          <input type="email" id="email" ref={emailRef} placeholder="Enter your email" required />
        </div>

        <div className="mb-5">
          <label  className="me-4" htmlFor="password">Password</label>
          <input type="password" id="password" ref={passwordRef} placeholder="Enter your password" required />
        </div>

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default RegistrationForm;