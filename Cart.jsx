import React from 'react'
import { useDispatch,useSelector } from 'react-redux';
import { remove } from '../redux/cartSlice';
import CompHead from './CompHead';
import { useState } from 'react';
import {Link} from 'react-router-dom'


function Cart() {
      const[state,setState]=useState({  id:0,title:"",price:0,description:"",image:"",category:"",rating:{rate:"",count:0}})
  
      const[finalCost,setFinalCost]=useState(null);
      const [order, setOrder] = useState(null);
      const [gst, setGst] = useState(0);
    const [cgst, setCgst] = useState(0);

      let count=useSelector(state =>state.cartSlice.cartCount);
    
      const cartItems = useSelector(state=>state.cartSlice.cartItems);

    let dispatch = useDispatch();
      
      const clickbutton = (mycart) => {
        dispatch(remove(mycart));
        alert(`${mycart.title} item deleted!`);
      };

      function generateOrderNumber() {
        return 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    }
    function calculateTaxes(amount) {
      let gstPercentage = Math.floor(Math.random() * (18 - 5 + 1)) + 5; // Random GST between 5% and 18%
      let gstAmount = (amount * gstPercentage) / 100;
      let cgstAmount = gstAmount / 2; // CGST is 50% of GST

      setGst(gstAmount.toFixed(2));
      setCgst(cgstAmount.toFixed(2));
  }
  function proceed(){


    const cost = cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    setFinalCost(cost.toFixed(2)); 
    setOrder(generateOrderNumber());
    calculateTaxes(cost);

  }


  return (
    <React.Fragment>
      <CompHead></CompHead>
        <div className="container mt-5">
        <div className="row d-flex flex-wrap">
        {
          cartItems.map(i=>
            <div className="col-lg-3 col-md-3 col-sm-3 col-12 mt-2">
            <div className="card shadow" style={{width:"250px",height:"380px"}}>
              <div className="card-header text-center">
                <img src={i.image}style={{width:"150px",height:"130px"}}/>
                </div>
                <div className="card-body">
                  <h5 className="text-center text-capitalize">{i.category}</h5>
                  <h5>{i.title.slice(0,20)}</h5>
                  <h5><b>Price: $</b> {i.price}</h5>
                  <h5><b>Stock: </b>{i.rating.count} left</h5>
                </div>
                <div className="card-footer text-center">
                <button className="btn bi bi-trash-fill text-danger fs-2" onClick={() => clickbutton(state)}></button>
                </div>
                
              </div>
              </div>
          )
        }

      </div>
      </div>
      <div className='mt-5 d-flex justify-content-center'>

          <button className='btn btn-danger fs-4' onClick={proceed}>Proceed To Buy</button>

          </div>

          <div className='container'>

            <div className="row">
            {finalCost !== null && (
                <div className=" alert alert-success mt-4  d-flex flex-column justify-content-center align-items-center" >
                 <table className="table table-bordered border-1 shadow text-center fs-4">
                  <thead>
                    <tr>
                      <th>Order Number</th>
                    <th>Total Items</th>
                    <th>Total Price</th>
                    <th>GST</th>
                    <th>CGST</th>
                    <th>Final Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    <td>{order}</td>
                      <td>{count}</td>
                      <td>$ {finalCost}</td>
                      <td>$ {gst}</td>
                      <td>$ {cgst}</td>
                      <td>$ {(parseFloat(finalCost) + parseFloat(gst)).toFixed(2)}</td>
                      <td></td>
                  </tbody>
                 </table>

                  
                       <Link to={`/place?order=${order}`} className='text-decoration-none btn btn-primary fs-4'>Place order</Link>
                  </div>
                
              )} 

            </div>

          


          </div>



    </React.Fragment>
  )
}

export default Cart