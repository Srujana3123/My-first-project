import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Place() {
    // Extract query parameters from URL
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const order = queryParams.get('order');

    return (
        <React.Fragment>
            <div className="row mt-5 bg-success" style={{ height: "400px" }}>
                <div className="col-lg-12 col-md-12 col-sm-12 col-12 text-center">
                    <h1 className="mt-3" style={{ fontSize: "60px" }}>
                        Order Placed <span style={{ fontSize: "60px" }}>&#9989;</span>
                        {/* Show the order number */}
                    {order && <h3 className="mt-3">Your Order Number: <b>{order}</b></h3>}
                    </h1>
                    <h2 className="mt-3"> Thank You! &#128077; &#128512;</h2>

                    

                    <Link to="/allproducts" className="btn btn-primary fs-4 mt-5">Continue</Link>
                    <h4 className="ms-3 mt-2">
                        Shopping with <span className="fw-bold" style={{ color: 'maroon' }}><i>CLOTHIFY...</i></span>
                    </h4>
                </div>
            </div>
        </React.Fragment>
    );
}

export default Place;