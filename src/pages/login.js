import React, { useState } from 'react';
import { useNavigate, Link } from "react-router-dom";
import { toast } from 'react-toastify';
import { Form, Button, Row, Col } from "react-bootstrap";
import FormContainer from "../components/FormContainer";  
import Navbar from "../components/navbar";

const LoginScreen = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault(); // prevents page reload on form submission
    try {
      console.log('Submitting login for:', username);
      const response = await fetch('https://nimbustracker.onrender.com/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ username, password }),
      });
      
      if (response.ok) {
        const data = await response.json();
        // Handle successful login
        console.log('Login successful:', data);
        navigate('/',{
          state: { user: username }
        });
      } else {
        const errorData = await response.json();
        console.error('Login failed:', errorData);
        throw new Error(errorData.error || 'Login failed');
      }
    } catch (err) {
      toast.error(err.message || 'Login failed');
    }
  };

  return (
    <>
    <Navbar />
    <FormContainer>
      <h1>Sign In</h1>

      <Form onSubmit={submitHandler}>
        <Form.Group className='my-2' controlId='username'>
          <Form.Label>Username</Form.Label>
          <Form.Control
            type='text'
            placeholder='Enter username'
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          ></Form.Control>
        </Form.Group>

        <Form.Group className='my-2' controlId='password'>
          <Form.Label>Password</Form.Label>
          <Form.Control
            type='password'
            placeholder='Enter password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          ></Form.Control>
        </Form.Group>

        <Button
          type='submit'
          variant='primary'
          className='mt-3'
        >
          Sign In
        </Button>
      </Form>

      <Row className='py-3'>
        <Col>
          New Customer? <Link to='/register'>Register</Link>
        </Col>
      </Row>
    </FormContainer>
    </>
  );
};

export default LoginScreen;
