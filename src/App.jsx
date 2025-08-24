import './App.css'
import ReactDOM from "react-dom/client";
import {BrowserRouter, Link, Routes, Route} from "react-router-dom";
import Home from "./components/Home";
import About from './components/About';
function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter >
     <ul>
    <li>
      <Link to="/">Home</Link>
    </li>
    <li>
      <Link to="/about">About</Link>
    </li>
  </ul>
      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
