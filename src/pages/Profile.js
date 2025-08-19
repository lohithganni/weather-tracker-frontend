import React, { useState } from 'react';
import { useNavigate, Link } from "react-router-dom";
import { toast } from 'react-toastify';
import { Form, Button, Row, Col } from "react-bootstrap";
import FormContainer from "../components/FormContainer";  
import Navbar from "../components/navbar";

const Profile = ()=>{
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    useEffect(()=>{
        
    },[])
    return(
        <>
            <Navbar/>
            <div className="">

            </div>
        </>
    )
}