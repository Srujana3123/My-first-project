import React from "react";
import {BrowserRouter, Route,Routes} from 'react-router-dom'
import Login from "./components/Login";
import Homepage from "./components/Homepage";
import IndexPage from "./components/IndexPage";
import Details from "./components/Details";
import More from "./components/More";
import Products from "./components/Products";
import Contact from "./components/Contact";
import AllProducts from "./components/AllProducts";
import Cart from "./components/Cart";
import Place from "./components/Place";
import Register from "./components/Register";
import FgtPswd from "./components/FgtPswd";


function App(){
return(
<React.Fragment>
<BrowserRouter>
<Routes>
    <Route path="/" element={<IndexPage></IndexPage>}></Route>
    <Route path="/login" element={<Login></Login>}></Route>
    <Route path="/contact" element={<Contact></Contact>}></Route>
    <Route path="/cart" element={<Cart></Cart>}></Route>
    <Route path="/place" element={<Place></Place>}></Route>
    <Route path="/register" element={<Register></Register>}></Route>
    <Route path="/forgotpassword" element={<FgtPswd></FgtPswd>}></Route>
    <Route path="/allproducts" element={<AllProducts></AllProducts>}></Route>

    <Route path="/homepage" element={<Homepage></Homepage>}>

    <Route path="products/:cat" element={<Products></Products>}></Route>
    
    </Route>

    <Route path="/details/:id" element={<Details></Details>}>
    
    <Route path="more/:id" element={<More></More>}></Route>
    
    </Route>

</Routes>
</BrowserRouter>
</React.Fragment>
)


}

export default App;