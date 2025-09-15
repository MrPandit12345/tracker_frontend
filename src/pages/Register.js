import React, { useEffect } from 'react';
import api from '../api/axiosInstance';
import './register.css';
import {Form,Input } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
const Register = () => {
    const navigate = useNavigate();
    // form submit
    const submitHandler = async (values) =>{
       try {
         await api.post('/users/register',values)
         alert('Registeration Successfull');
         navigate('/login');
       } catch (error) {
        alert(`Login fail ${error}`);
        
       }
        
    };

    // prevent for login user
    useEffect(()=>{
        if(localStorage.getItem('user')){
            navigate('/')
        }
    },[navigate])
  return (
    <>
    <div className='register-page '>
       <Form layout="vertical" onFinish={submitHandler}>
        <h1>Register Page</h1>
        <Form.Item label="Name" name="name">
            <Input/>
        </Form.Item>
        <Form.Item label="Email" name="email">
            <Input type="email"/>
        </Form.Item>
        <Form.Item label="Password" name="password">
            <Input type="password"/>
        </Form.Item>
        <div className='d-flex justify-content-between'>
            <Link to={'/login'}>Already Register click here</Link>
            <button className='btn btn-primary'>Register</button>

        </div>
       </Form>
    </div>
      
    </>
  )
}

export default Register
