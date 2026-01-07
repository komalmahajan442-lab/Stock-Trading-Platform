import React from "react";
import "./summary.css";
const Summary = () => {
  return (
    <div className="container my-4">
      {/* Username */}
      <div className="username text-center text-md-start">
        <h6>Hi, User!</h6>
        <hr className="divider" />
      </div>

      {/* Equity Section */}
      <div className="section mb-4">
        <span>
          <p className="fw-bold">Equity</p>
        </span>

        <div className="row align-items-center text-center text-md-start">
          {/* First column */}
          <div className="col-12 col-md-6 mb-3 mb-md-0">
            <h3>3.74k</h3>
            <p>Margin available</p>
          </div>

          {/* Divider only visible on desktop */}
          <div className="d-none d-md-block col-md-1">
            <hr className="vr" style={{ height: "100%" }} />
          </div>

          {/* Second column */}
          <div className="col-12 col-md-5">
            <p>
              Margins used <span>0</span>
            </p>
            <p>
              Opening balance <span>3.74k</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      {/* Holdings Section */}
      <div className="section mb-4">
        <span>
          <p className="fw-bold">Holdings (13)</p>
        </span>

        <div className="row align-items-center text-center text-md-start">
          {/* First column */}
          <div className="col-12 col-md-6 mb-3 mb-md-0">
            <h3 className="profit">
              1.55k <small className="text-success">+5.20%</small>
            </h3>
            <p>P&L</p>
          </div>

          {/* Divider only visible on desktop */}
          <div className="d-none d-md-block col-md-1">
            <hr className="vr" style={{ height: "100%" }} />
          </div>

          {/* Second column */}
          <div className="col-12 col-md-5">
            <p>
              Current Value <span>31.43k</span>
            </p>
            <p>
              Investment <span>29.88k</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </div>
  );
};

export default Summary;
