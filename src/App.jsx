import React from 'react';
import { Route, Routes } from 'react-router';
import Home from './Component/Home';
import ProductDetails from './Pages/CardDetails';
import JustRoute from './Component/JustRoute';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>} >
        <Route path='/' element={<JustRoute/>} />
          <Route path='/product-details/:id' element={<ProductDetails/>}/>
        </Route>
      </Routes>
      
    </div>
  );
};

export default App;