import React, { Suspense } from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const BasketLayout = ({ children }) => {
  return (
    <>
      <div className="page-wrapper">
        <main className="main">
          <Suspense fallback={<div>Loading...</div>}>
            <Outlet />
          </Suspense>
        </main>

      </div>

    </>
  );
};

export default BasketLayout; 