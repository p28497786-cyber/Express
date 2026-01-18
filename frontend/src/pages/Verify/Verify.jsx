 import React from 'react'
 import './Verify.css'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import { useEffect } from 'react';
import axios from 'axios';

 const Verify = () => {
  

    const [searchParams] = useSearchParams();
    const success = searchParams.get("success");
    const orderId = searchParams.get("orderId"); // Corrected to match backend param
    const { url } = useContext(StoreContext);
    const navigate = useNavigate();

    const verifyPayment = async () => {
      try {
        const response = await axios.post(url + "/api/verify", { success, orderId });
        if (response.data.success) {
          navigate("/myorders");
        } else {
          navigate("/");
        }
      } catch (error) {
        navigate("/");
      }
    };

    useEffect(() => {
      verifyPayment();
      // eslint-disable-next-line
    }, []);

   return (
     <div className='verify'>
        <div className="spinner"></div>    
            </div>
   )
 }
 
 export default Verify