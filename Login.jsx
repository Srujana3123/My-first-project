import React from 'react'

import {useFormik} from 'formik'
import axios from 'axios'
import { useCookies } from 'react-cookie'
import { useNavigate } from 'react-router-dom';
import {Link} from 'react-router-dom'

function Login() {


  const[cookie,setCookie,removeCookie]=useCookies('user-id');

  let navigate=useNavigate();
 

  const formik=useFormik({

    initialValues:{
        Username:'',
        Password:''
    },
    onSubmit:(user)=>{
        axios.get("admins.json").then(response=>{
            const users = response.data

            // Check if any user matches the entered credentials
            const validUser = users.some(u => u.Username === user.Username && u.Password === user.Password)

            if (validUser){
            // if(user.Username==response.data[0].Username && user.Password==response.data[0].Password){
                setCookie('user-id',user.Username);
                navigate('/homepage');
                alert('Successfully logged in');
                window.location.reload();
            }
            else {
                alert('invalid credentials');
            }
        })
    }
})


return (

<React.Fragment>
        
        <div className="container mt-3 d-flex justify-content-center align-items-center text-center" style={{paddingTop:"150px"}}> 
            <form className="w-75 shadow p-4" onSubmit={formik.handleSubmit} style={{height:"300px",maxWidth:'400px',width:'90%'}}>
            <div className="text-center">
        <h4 style={{color:"black"}}> <b> Login Here </b></h4>
        </div>
                    <div className="input-group shadow">
                            <span className="bi bi-person-fill me-2 fs-3 input-group-text"></span>
                            <input type="username" placeholder="Username" name="Username" className="form-control-lg form-control-sm form-control" onChange={formik.handleChange}/>
                                </div>
                            <div className="input-group shadow mt-2">
                                <span className="bi bi-key-fill me-2 fs-3 input-group-text"></span>
                            <input type="password" placeholder="Password" name="Password" className="form-control-lg form-control-sm form-control" onChange={formik.handleChange}/>
                                </div>
                            <div className="mt-3">
                                <Link to="/forgotpassword" className="text-dark fs-5">Forget Password?</Link>
                                </div>
                                <div className="mt-3 d-flex justify-content-between">
                                <h5><Link to="/register" className="btn btn-danger">Register</Link></h5>
                            <input type="submit" value="Login" className="btn btn-primary fs-6 text-white"/>                     
                         
                    </div>
                   
            </form>
            
             
        </div>
    </React.Fragment>

)
}

export default Login