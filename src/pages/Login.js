import React,{useEffect } from 'react';
import api from '../api/axiosInstance';
import {Form,Input} from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import './register.css';

const Login = () => {
    const navigate = useNavigate();
    // form submit
    const submitHandler = async (values) =>{
       try {
            const {data}= await api.post('/users/login',values)
            alert("Login succesful");
            localStorage.setItem('user',JSON.stringify({...data.user,password:''}))
            navigate('/')
       } catch (error) {
           alert(`login fail:${error}`)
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
       <div className='login-page '>
          <Form layout="vertical" onFinish={submitHandler}>
           <h1>Login Page</h1>
           <Form.Item label="Email" name="email">
               <Input type="email"/>
           </Form.Item>
           <Form.Item label="Password" name="password">
               <Input type="password"/>
           </Form.Item>
           <div className='d-flex justify-content-between'>
               <Link to={'/register'}>Don't have account</Link>
               <button className='btn btn-primary'>Login</button>
   
           </div>
          </Form>
       </div>
       </>
  )
}

export default Login
