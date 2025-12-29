
import './App.css'
import "tailwindcss";
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import PGDetails from './pages/PGDetails';

function App() {
  

  return (
    <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/search' />
          <Route path='pg/:id' element={<PGDetails/>} />
        </Routes>
    </BrowserRouter>
  );
}

export default App
