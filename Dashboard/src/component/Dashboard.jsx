import React, {useState,useEffect} from "react";
import { Route, Routes } from "react-router-dom";


import Funds from "./Funds";
import Holdings from "./Holdings";

import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import { GeneralContextProvider } from "./GeneralContext";
import axios from "axios";
import { Cookie } from "@mui/icons-material";



const Dashboard = () => {
  const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            
            

            try {
                const res = await axios.get('http://localhost:3002/api/protected', {
withCredentials:true,
                });
                setUser(res.data.user);
            } catch (err) {
                console.log(err);
                window.location.href = 'http://localhost:5173';
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    if (loading) return <div>Loading...</div>;

  return (
    <div className="dashboard-container">
      <GeneralContextProvider>
        <WatchList />
      </GeneralContextProvider>
      <div className="content">
        <Routes>
          <Route exact path="/" element={<Summary />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/holdings" element={<Holdings />} />
          <Route path="/positions" element={<Positions />} />
          <Route path="/funds" element={<Funds />} />
  
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;