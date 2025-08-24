import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import  "./TotalFileStyles.css";
import Encryption from './Encryption'
import Decrption from "./Decrption";
import { BrowserRouter as Router, Routes, Route, Link, BrowserRouter,useNavigate,useLocation } from "react-router-dom";

function Home(){
  return(
    <>
     <div className="twoButton-text"> 
       <h3 id="">Secure Your File here </h3>
        <div className='twoButton'>
          <Link className="inside-btn" to="/Encrpt">Encryption</Link>
        <Link className="inside-btn"  to="/Decrpt">Decryption</Link>
        </div>
      </div>
     </>
  )
}

function App() {
  const location = useLocation();
 
  return(
    <> 
    <div className="text-logo">
            <img src="/assets/icon.png" alt="icon" />
            <h4 className='text-black'>File Locker</h4>
    </div>
    <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Encrpt" element={<Encryption/>}></Route>
            <Route path="/Decrpt" element={<Decrption/>}></Route>
     </Routes>

</>
) }
createRoot(document.getElementById('root')).render(

  <StrictMode>
            <BrowserRouter>
            <App/>
             </BrowserRouter>
  </StrictMode>
);
