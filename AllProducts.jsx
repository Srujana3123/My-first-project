import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {Link} from 'react-router-dom'
import CompHead from './CompHead'

function AllProducts() {

    const[state,setState]=useState([{id:0,title:"",price:0,description:"",image:"",category:"",rating:{rate:"",count:0}}])

    useEffect(()=>{


        axios.get("https://fakestoreapi.com/products").then(response=>setState(response.data))
    },[])

  return (
        <React.Fragment>
            <CompHead/> 
            <div className="container-fluid">
            <div className="row d-flex flex-wrap">
                <h2 className="text-end pe-5"> <Link to="/homepage" className="btn btn-danger fs-4 mt-2">Back</Link></h2>
                {
                    state.map(p=>
                    <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                        <div className="card shadow mt-3" style={{width:"350px",height:"400px"}}>
                            <div className="card-header text-center">
                                <img src={p.image} style={{height:"250px",width:"250px"}}/>
                            </div>

                            <div className="card-body">
                                <p className="fw-bold text-center">{p.title.slice(0,36)}</p>
                            </div>
                            
                            <div className="card-footer text-center">
                            <Link className='text-decoration-none btn btn-dark' to={`/details/${p.id}`}>More Details</Link>
                            </div>
                        </div>
                    </div>
                        
                    )
                }
     
            </div>

           
            </div>
            







        </React.Fragment>



)
}

export default AllProducts