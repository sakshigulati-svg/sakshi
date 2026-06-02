import { Routes, Route } from "react-router-dom";

import MyNavbar from "./Components/Navbar";
import Home from "./Components/Home";
import About from "./Components/About";
import AlertDismissible from "./Components/Alert";
import RegistrationForm from "./Components/Form";
import Counter from "./Components/Counter";
import Comments from "./Components/Comments";
import Contact from "./Components/Contact";
import NotFound from "./Components/NotFound";


function App() {
  return (
    <>
      <MyNavbar /> {/* always visible */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/alert" element={<AlertDismissible />} />
        <Route path="/form" element={<RegistrationForm />} />
  <Route path="/comments" element={<Comments />} />
 <Route path="/count" element={<Counter />} />
 <Route path="/contact" element={<Contact />} />
 <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;