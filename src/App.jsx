import { Route, Routes } from 'react-router';
import Home from './Component/Home';
import ProductDetails from './Pages/CardDetails';
import JustRoute from './Component/JustRoute';
import CartPage from './Pages/addToCart';
import Register from './Authentication/registration';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>} >
        <Route path='/' element={<JustRoute/>} />
          <Route path='/product-details/:id' element={<ProductDetails/>}/>
          <Route path='/add-to-cart' element={<CartPage/> } />
          <Route path='/registration' element={<Register/>} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;