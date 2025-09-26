import React, { useState,useEffect } from "react";
import CompHead from "./CompHead";
import { Outlet } from "react-router-dom";
import axios from 'axios';
import {Link} from 'react-router-dom'
import AllProducts from "./AllProducts";

function Homepage() {

      const[state,setState]=useState([]);

      useEffect(()=>{
        axios.get("https://fakestoreapi.com/products/categories").then(response=>setState(response.data));
 
        },[])

  return (
    <React.Fragment>
      <CompHead />
      <div>
              <div className="container">
                      <div className="row align-items-center">
                          <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                              <h1 style={{fontSize:"50px"}}><i>Get upto 30% off on</i><br/>
                              <span style={{fontSize:"70px"}}>NEW ARRIVALS</span><br/><br/>
                              <Link to="/allproducts" className="btn btn-outline-success ms-5 fs-1">Shop Now</Link>  
                             </h1>
                          </div>
                          <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                              <img src="images/home1.png" style={{height:"350px",width:"450px"}}/>
                          </div>
                      </div>
                  </div>

      <div className="container-fluid mt-5">
        <div className="row text-center d-flex">
          <h2 className="text-start ms-4">Shop by Category</h2>
          <div className="col-lg-2 col-md-2 col-sm-2 col-12 left-column rounded rounded-4 px-0 bg-transparent ps-5" style={{width:"300px"}}>
         
              <ul className='list-unstyled'>
              {
                state.map(cat=>
                <li className='my-3 fs-5'>
                  <Link to={`products/${cat}`} className='text-decoration-none text-capitalize text-white btn btn-primary fs-4 w-100' id="catlink">{cat}</Link>
                </li>
                )
              }
              </ul>

              </div>

              <div className='col-lg-10'>                

                <Outlet></Outlet>

              </div>
        </div>
      </div>
      </div>
       
    </React.Fragment>
  );
}

export default Homepage;
