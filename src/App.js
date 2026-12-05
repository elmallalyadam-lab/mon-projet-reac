import './App.css';
import {Routes, Route} from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Articles from "./Articles";
import Detail from "./Detail";
import NavBar from "./NavBar";
import NotFound from "./NotFound";

function App() {
  return (
    <div className="App">
      <NavBar /> 
      <Routes>
        <Route path = "/" element ={<Home/>} />
        <Route path = "/About" element ={<About/>} />
        <Route path = "/Articles" element ={<Articles/>} />
        <Route path = "/Articles/:id" element ={<Detail/>} />
        <Route path = "*" element ={<NotFound/>} />
      </Routes>
    </div>
  );
}

export default App;
