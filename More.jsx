import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios';

function More() {


 

 const[state,setState]=useState({id:0,title:"",price:0,description:"",image:"",category:"",rating:{rate:"",count:0}})

 let params=useParams();


 useEffect(()=>{

  axios.get(`https://fakestoreapi.com/products/${params.id}`).then(
   response=>setState(response.data)
  ).catch(error=>console.log(error));

 },[])


 

  return (

   <React.Fragment>

<div className='container mt-3 fs-4'>

<dt>Price</dt>
<dd>{state.price}</dd>

<dt>Rating</dt>
<dd>{state.rating.rate}</dd>

<dt>Count</dt>
<dd>{state.rating.count}</dd>





</div>
  

   </React.Fragment>
  
   
  )
}

export default More;