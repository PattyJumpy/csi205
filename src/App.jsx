import { useState, useEffect } from 'react';
import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom';
import Layout from './layouts/Layout';
import Home from './page/Home';
import AnimationP from './page/AnimationP';
import CalculatorP from './page/CalculatorP';
import Component from './page/Components';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import './App.css';
import Todos from './page/Todos';
import Products from './page/Products'
import Cart from './page/Cart'
import Login from './page/Login'
import { fetchProducts } from './data/products';





function App() {
  const [token, setToken] = useState(null)

  const [products, setProducts] = useState([]);
  const [carts, setCarts] = useState([]);
  const [tab, setTab] = useState('');

  // useEffect(() => setProducts(fetchProducts()), []);
  // useEffect(() => console.log(products), [products]);

  // useEffect(() => {
  //   setTab(intTab);
  // }, []);

const onLogin = (userData) => {
  setToken(userData)
}

const Logout = () => {
  setToken(null)
}

  if (!token) {
  return (
    <BrowserRouter basename='/csi205/'>
      <Routes>
        <Route path="*" element={<Login onLogin={onLogin} />} />
      </Routes>
    </BrowserRouter>
  );
}

return (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout token={token} Logout={Logout} />}>
        <Route index element={<Home />} />
        <Route path="Component" element={<Component />} />
        <Route path="animation" element={<AnimationP />} />
        <Route path="calculator" element={<CalculatorP />} />
        <Route path="todos" element={<Todos />} />
        <Route path="products" element={<Products />} />
        <Route path="cart" element={<Cart />} />
        <Route
          path="*"
          element={
            <div className="text-center p-10">
              <h2 className="text-3xl font-bold">404 - Page Not Found</h2>
            </div>
          }
        />
      </Route>
    </Routes>
  </BrowserRouter>
)
}


//   if (token === '') {
//   return (<Login />)
// } else {

//   return (
//     <div className="d-flex justify-content-center align-items-center min-vh-100">
//       <div className="border-3 border-black rounded-3 p-4" style={{ width: '90%' }}>
//         <HashRouter>
//           <Routes>
//             <Route element={<Layout products=
//               {products} carts={carts} tab={tab} setTab={setTab} />}>
//               <Route path="/" element={<Home />} />
//               <Route path="/home" element={<Home />} />
//               <Route path="/animation" element={<AnimationP />} />
//               <Route path="/calculator" element={<CalculatorP />} />
//               <Route path="/component" element={<Component />} />
//               <Route path="/products" element={<Products />} />
//               <Route path="/cart" element={<Cart />} />
//               <Route path="/todos" element={<Todos />} />
//               <Route path="/Login" element={<Login />} />
//             </Route>
//           </Routes>
//         </HashRouter>
//       </div>
//     </div>
//   );
// }
// }


export default App;
