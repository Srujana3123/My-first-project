import React from 'react'
import { useCookies } from 'react-cookie';
import { useNavigate } from 'react-router-dom';
import {Link} from 'react-router-dom'
import { useSelector } from 'react-redux';

function CompHead() {
      
  const[cookies,setCookie,removeCookie]=useCookies('user-id');
  const cartCount = useSelector(state=>state.cartSlice.cartCount);


  let navigate=useNavigate();

  // function handleLogout(){

  // removeCookie('user-id');
  // alert('Logged Out');
  // navigate('/');
  // }
  return (
    <React.Fragment>

<nav className="navbar navbar-expand-lg justify-content-center" style={{backgroundColor:'lightsteelblue'}}>
  <div className="container-fluid">
    <a className="navbar-brand fw-bold text-danger fs-1 " style={{fontFamily:"algerian"}} href="#">Clothify</a>
    <form className="d-flex" role="search">
        <input className="form-control ms-3" type="search" placeholder="🔍 Search" aria-label="Search"/>
        
      </form>
      {/* <Link to="/cart" className="bi bi-cart-fill text-dark fs-4 ps-5"><span>{cartCount}</span></Link> */}
      <Link to='/cart' className='btn btn-dark text-white text-decoration-none position-relative ms-5'>
                                <i className='bi bi-cart-fill fs-5 text-white'>
                                    {cartCount > 0 && (
                                        <span className='text-white fw-bold count' style={{
                                            position: 'absolute',top: '-5px',right: '-5px', 
                                            backgroundColor: 'red', borderRadius: '50%', padding: '2px 5px', 
                                            fontSize: '18px',zIndex: 10,
                                        }}>
                                            {cartCount}
                                        </span>
                                    )}</i></Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item d-flex">
          <Link to="/homepage" className="nav-link active ms-5 fw-bold fs-4" id="navlink" aria-current="page">Home</Link>
          <Link to="/contact" className="nav-link active ms-5 fw-bold fs-4" id="navlink" aria-current="page">ContactUs</Link>
        </li>
        
      </ul>
      <div>
         <ul className="nav-item dropdown mt-2" style={{paddingRight:"150px"}}>
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            <i className="bi bi-person-fill fs-3 "></i></a>
          <ul className="dropdown-menu ">
            <li className="nav-item d-flex">
        <i><h5 className="mt-1 ms-2">  {cookies['user-id']}</h5></i>
        <Link to="/" className="btn btn-warning me-2 ms-3">Logout</Link> </li>
          </ul>
        </ul>
        </div>
      
        
     
    </div>
  </div>
</nav>






    </React.Fragment>
  )
}

export default CompHead