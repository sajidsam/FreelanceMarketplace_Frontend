import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import AllRoutes from './Routes/AllRoutes';
import ScrollToTop from './Components/ScrollToTop';

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AllRoutes />
    </BrowserRouter>
  );
};

export default App;
