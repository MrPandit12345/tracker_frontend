import React, {useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
    const [loginUser,setLoginUser]= useState('')
    const navigate = useNavigate()
    useEffect(()=>{
        const user = JSON.parse(localStorage.getItem('user'))
        if(user){
            setLoginUser(user)
        }
    },[]);

    const logoutHandler = () =>{
        localStorage.removeItem('user')
        navigate('/login')
        alert("Logout successfully")
    }
    return (
        <>
            <nav className="navbar navbar-expand-lg bg-body-tertiary p-2 ">
                <div className="container-fluid">
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo01" aria-controls="navbarTogglerDemo01" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="navbarTogglerDemo01">
                        <Link to={'/'} className="navbar-brand" >Expense Management</Link>
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <p className='p-1 fw-bold'>{loginUser && loginUser.name}</p>
                            </li>
                            <li className="nav-item">
                               <button className='btn btn-primary p-1 ms-2 me-2' onClick={logoutHandler}>Logout</button>
                                </li>
                        </ul>
                    </div>
                </div>
            </nav>

        </>
    )
}

export default Header
