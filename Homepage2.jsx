import React, { useEffect, useState } from 'react'
import CompHead from './CompHead'
import axios from 'axios'
import { useCookies } from 'react-cookie';
import { Link, Outlet } from 'react-router-dom';

function Homepage2() {
  const[state,setState]=useState([{id:0,title:"",price:0,description:"",image:"",category:"",rating:{rate:"",count:0}}])
  useEffect(()=>{
    axios.get("https://fakestoreapi.com/products").then(response=>setState(response.data))

  },[])
  


  return (
    <React.Fragment>

        <CompHead></CompHead>

       <div className='container-fluid mt-5'>
       
          <div className="row text-center ">
       
       <div className="col-lg-2 col-md-2 col-sm-2 col-12">
        <ul className='list-unstyled shadow border border-3 rounded rounded-5'>
        
          <li className='my-3 fs-3' id="catlink">
           <Link to="/all" className='text-decoration-none text-capitalize text-dark '>All</Link>
           <hr/>
          </li>
          <li className='my-3 fs-3' id="catlink">
           <Link to="/clothes" className='text-decoration-none text-capitalize text-dark '>Clothes</Link>
           <hr/>
          </li>
          <li className='my-3 fs-3' id="catlink">
           <Link to="/furniture" className='text-decoration-none text-capitalize text-dark '>Furniture</Link>
           <hr/>
          </li>
          <li className='my-3 fs-3' id="catlink">
           <Link to="/electronics" className='text-decoration-none text-capitalize text-dark '>Electronics</Link>
           <hr/>
          </li>
          <li className='my-3 fs-3' id="catlink">
           <Link to="/shoes" className='text-decoration-none text-capitalize text-dark '>Shoes</Link>
           <hr/>
          </li>
          <li className='my-3 fs-3' id="catlink">
           <Link to="/miscell" className='text-decoration-none text-capitalize text-dark '>Miscelleanous</Link>
           <hr/>
          </li>
        </ul>
       
       </div>
       
       <div className='col-lg-10'>
       
        <Outlet></Outlet>
       
       </div>
       
       
          </div>
       
         </div>

        
        
    </React.Fragment>
  )
}

export default Homepage2


