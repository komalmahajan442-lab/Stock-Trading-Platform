import React from "react";
import { Link } from "react-router-dom";

const Orders = () => {
  return (
    <div className="container d-flex flex-column justify-content-center align-items-center text-center" style={{ minHeight: "80vh" }}>
      <div className="no-orders p-4 rounded shadow-sm">
        <p className="mb-3 fs-5">You haven't placed any orders today</p>

        <Link to={"/"} className="btn btn-primary px-4 py-2">
          Get Started
        </Link>
      </div>
    </div>
  );
};

export default Orders;
