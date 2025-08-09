import './home.css'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import App from './App.jsx'
import { useEffect } from 'react';
function Home() {
        
    return (
        <>         
            <div className='outer-home-div'>
                <h4>"Eating is a necessity, but cooking is an art."</h4>
                <button id='getstarted'><Link to='/App' className='getstarted-btn-link'>GET STARTED</Link></button>
            </div>
        </>
    )
}
export default Home;