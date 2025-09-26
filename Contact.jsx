import React from 'react'
import CompHead from './CompHead'
import {Link} from 'react-router-dom'

function Contact() {
  return (
<React.Fragment>
    <CompHead></CompHead>

      
        <div className='row mt-5'>
        <div className='col-lg-5 col-md-5 col-sm-5 col-12'>

        <h1 className="text-white">Contact Us</h1>

        <form className="p-3" style={{width:"400px"}}>
          <div>
            <div>
              <b className="bi bi-person-fill me-3 fs-2 p-4 text-white"></b><input type="text" placeholder="Name" className="form-control-lg"/>
              </div>
          <div>
              <b className="bi bi-envelope-at me-3 fs-2 p-4 text-white"></b><input type="email" placeholder="Email" className="form-control-lg"/>
           </div>
           <div>
              <b className="bi bi-phone me-3 fs-2 p-4 text-white"></b><input type="text" placeholder="Phone" className="form-control-lg"/>
           </div>
           <div>
            <textarea cols="40" rows="4" placeholder='About yourself' maxlength="300" className="form-control mt-3"/>
           </div>
           <div>
            <Link to="/homepage2" className="btn btn-primary mt-3 mb-3 ms-5 text-center">Send Message</Link>
           </div>
           </div>
        </form>
        </div>

        <div className="col-lg-7 col-md-7 col-sm-7 col-12 p-2">
        {/* <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.287667563705!2d78.39912837498782!3d17.49377608341165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91f30076cb0f%3A0xd71e8dba19e3b3ae!2sKPHB%20METRO!5e0!3m2!1sen!2sin!4v1740936960394!5m2!1sen!2sin" 
          style={{width:"400",height:"300" }}allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe> */}
        <div><iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.5452074268287!2d78.38905447498753!3d17.481468583421908!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb918f681a28c9%3A0x548624400016e686!2sDMart!5e0!3m2!1sen!2sin!4v1740937297530!5m2!1sen!2sin" 
         style={{width:"400px",height:"300px"}} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" className="form-control"></iframe>
        </div>
        </div>
      </div>
</React.Fragment>  )
}  

export default Contact