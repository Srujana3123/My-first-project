import React from 'react'
import {Link} from 'react-router-dom'

function Register() {
    return (
        <React.Fragment>
        <div className="text-center">
            
            <p><br/><br/></p>
                    <code className="text-danger fs-2 mt-5 text-center"> Error 404...Page not found....</code>
    
        </div>
        <div style={{paddingTop:"120px"}}>
                <Link to="/login" style={{paddingLeft:"1000px",maxWidth:"300px",width:"100%"}} className="text-dark fs-4 "> Back </Link>
        </div>
        </React.Fragment>
       
      )
}

export default Register