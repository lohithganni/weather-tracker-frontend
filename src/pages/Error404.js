import React from 'react';
import Navbar from '../components/navbar';
import '../App.css';
const Error404 = () => {
    return ( 
        <>  
            <Navbar />
            <div className="error-container"><h1>404 - Page Not Found</h1></div>
        </>
     );
}
 
export default Error404;