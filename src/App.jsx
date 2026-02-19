import React from "react";
import Navbar from "./Navbar";
import About from "./Component/About";
import Home from "./Component/Home";
import { Route,Routes } from "react-router-dom";

import Projects from "./Component/Projects";
import Experience from "./Component/Experience";
import Contact from "./Component/Contact";
const App=()=>{
  return(
    <>
    <Navbar/>
<Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/about" element={<About/>}/>

  <Route path="/projects" element={<Projects/>}/>
  <Route path="/education_experience" element={<Experience/>}/>
  <Route path="/contact" element={<Contact/>}/>
  
</Routes>
    </>
 
)
}
export default App