import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import AllRoutes from './Routes/AllRoutes';
import ScrollToTop from './Components/ScrollToTop';
import RouteTitle from './Components/RouteTitle';

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <RouteTitle />
      <AllRoutes />
    </BrowserRouter>
  );
};

export default App;
