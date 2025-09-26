import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function Products() {


 const[products,setProducts]=useState([{id:0,title:"",price:0,description:"",image:"",category:"",rating:{rate:"",count:0}}])

 let params=useParams();

 useEffect(()=>{

  axios.get(`https://fakestoreapi.com/products/category/${params.cat}`).
  then(response=>setProducts(response.data)).catch(error=>console.log(error));


 },[params.cat])



  return (
    
   <React.Fragment>

<div className='container-fluid mt-2 ms-2'>



 <div className=' d-flex flex-wrap'>
  {
   products.map(product=>
    <div className='card p-3 m-3 shadow' style={{width:"300px"}}>
     <img src={product.image} style={{height:"200px"}} className='img-fluid'></img>

     <div className='card-body'>
      <h6>{product.title}</h6>
      </div>

      <Link className='text-decoration-none btn btn-dark' to={`/details/${product.id}`}>More Details</Link>
    </div>
   )
  }

 </div>

</div>


   </React.Fragment>
    
  )
}

export default Products