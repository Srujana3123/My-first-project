import React, { useEffect, useState } from 'react'
import { Link, Outlet, useParams } from 'react-router-dom'
import axios from 'axios';
import CompHead from './CompHead';
import { addCart } from '../redux/cartSlice';
import { useDispatch } from 'react-redux';

function Details() {
    const[state,setState]=useState({  id:0,title:"",price:0,description:"",image:"",category:"",rating:{rate:"",count:0}})
   
 useEffect(()=>{

  axios.get(`https://fakestoreapi.com/products/${params.id}`).then(
   response=>setState(response.data)
  ).catch(error=>console.log(error));

 },[])
 let params=useParams();
 let dispatch = useDispatch();
  
 const clickbutton = (mycart) => {
   dispatch(addCart(mycart));
   alert(`${mycart.title.slice(0,20)} added to the cart!`);
 };

  return (

   <React.Fragment>
      <CompHead></CompHead>

<div className='container-fluid mt-5'>


<div className="row">

<div className="col-lg-3 col-md-3 col-sm-3 col-12">
<img src={state.image} className='img-fluid' style={{height:"300px"}}/>
</div>

<div className='col-lg-6 col-md-6 col-sm-6 col-12 fs-5'>

<dt>Title</dt>
<dd>{state.title}</dd>

<dt>Category</dt>
<dd>{state.category}</dd>

<dt>Description</dt>
<dd>{state.description}</dd>

<Link to={`/homepage/products/${state.category}`} className='btn btn-warning fs-4'> Back to {state.category}</Link>
{/* <Link to={`/homepage`} className='btn btn-warning fs-4'> Back  </Link> */}

<Link className='btn btn-warning m-2 fs-4' to={`more/${state.id}`}>More</Link>
<div className="text-center mt-3"><button className="btn btn-danger text-center fs-4" onClick={() => clickbutton(state)}>Add to cart</button></div>

</div>


<div className='col-lg-3 col-md-3 col-sm-3 col-12'>
 <Outlet></Outlet>
</div>


</div>


</div>
  

   </React.Fragment>
  
   
  )
}

export default Details