import React from 'react'
import IndexHead from './IndexHead'
import {Link} from 'react-router-dom'

function IndexPage() {
    
  return (
    <React.Fragment>

        <IndexHead></IndexHead>
        
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                        <h1 style={{fontSize:"50px"}}><i>Get upto 30% off on</i><br/>
                        <span style={{fontSize:"70px"}}>NEW ARRIVALS</span><br/>
                        <Link to="/login" className="btn btn-danger">Shop Now</Link>  </h1>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                        <img src="images/home1.png" className="img-fluid"/>
                    </div>
                </div>
            </div>
        
        <div className='border-top border-3 border-secondary my-2'>

        </div>
            {/* <div data-aos="flip-left"> */}
            <div className="row text-center px-5" >
                    <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                        <div className="womens border rounded rounded-2 mt-3">
                        <h1> Womens </h1>
                        <Link to="/login" className="btn btn-dark fs-4">Browse</Link>  
                        </div>  
                    </div>
                    <div className="col-lg-3 col-md-3 col-sm-3 col-12 mt-3">
                        <div className="mens">
                        <h1> Mens </h1>
                        <Link to="/login" className="btn btn-dark fs-4">Browse</Link>
                        </div> 
                    </div>
                    <div className="col-lg-3 col-md-3 col-sm-3 col-12 mt-3">
                        <div className="electronics">
                        <h1> Electronics </h1>
                        <Link to="/login" className="btn btn-dark fs-4">Browse</Link>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-3 col-sm-3 col-12 mt-3">
                        <div className="jewelery">
                        <h1> Jewellery </h1>
                        <Link to="/login" className="btn btn-dark fs-4">Browse</Link>
                        </div>
                    </div>
            </div>
            {/* </div> */}
           
 


        


    </React.Fragment>
  )
}

export default IndexPage