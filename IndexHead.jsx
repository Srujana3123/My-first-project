import React from 'react'
import {Link} from 'react-router-dom'

function IndexHead() {
  return (
    <React.Fragment>

<nav className="navbar navbar-expand-lg justify-content-center">
  <div className="container">
    <a className="navbar-brand fw-bold text-danger fs-1 " style={{fontFamily:"algerian"}} href="#">Clothify</a>
    <form className="d-flex" role="search">
        <input className="form-control ms-3" type="search" placeholder="🔍 Search" aria-label="Search"/>
        
      </form>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item d-flex">
          <Link to="/login" className="nav-link active ms-5 fw-bold fs-4" id="navlink" aria-current="page">Home</Link>
          <Link to="/login" className="nav-link active ms-5 fw-bold fs-4" id="navlink" aria-current="page">ContactUs</Link>
        </li>   
      </ul>
      <div>
        <Link to="/login" className="btn btn-primary justify-content-end fs-4">Login</Link>
      </div>
      
     
    </div>
  </div>
</nav>

    </React.Fragment>
  )
}

export default IndexHead