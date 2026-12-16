import axios from "axios";
import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:4000";

const VerifyServicePaymentPage = () => {
     const location = useLocation();
  const navigate = useNavigate();

  useEffect(()=>{
    let cancelled =false
    const verifyServicePayment=async()=>{
        const params= new URLSearchParams()
    }
  })
  return (
    <div>VerifyServicePaymentPage</div>
  )
}

export default VerifyServicePaymentPage