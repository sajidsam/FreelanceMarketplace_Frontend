import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AllRoutes from './Routes/AllRoutes';
import ScrollToTop from './Components/ScrollToTop';
import RouteTitle from './Components/RouteTitle';

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <RouteTitle />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            borderRadius: '12px',
            fontSize: '13px',
            fontWeight: '600',
          },
        }}
      />
      <AllRoutes />
    </BrowserRouter>
  );
};

export default App;
