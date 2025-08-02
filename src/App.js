import logo from './logo.svg';
import './App.css';
import First from "./First";
import Second from "./Second";
import Third from "./Third";
import Fourth from "./Fourth";
import Fifth from "./Fifth";
import Sixth from "./Sixth";
import Seventh from "./Seventh";
import Experience from "./Experience";
import NavBar from "./NavBar";
import {BrowserRouter, Routes, Route} from "react-router-dom";



function App() {
  return (
    <BrowserRouter>
     <NavBar/>
     <Routes> 
            <Route path="/"        element={ <First/> } />
            <Route path="/second"    element={ <Second/> } />
            <Route path="/third"  element={ <Third/> } />
            <Route path="/fourth"      element={ <Fourth/> } />
            <Route path="/fifth" element={ <Fifth/> } />
            <Route path="/sixth" element={ <Sixth/> } />
            <Route path="/seventh" element={ <Seventh/> } />
            <Route path="/experience" element={ <Experience/> } />
            <Route path="/*"        element={ <First/> } />

            


     </Routes>
</BrowserRouter>

  );
}

export default App;
