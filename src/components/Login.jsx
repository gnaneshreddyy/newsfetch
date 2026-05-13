import React, { useEffect } from 'react';
import Swal from "sweetalert2";

function Login() {
  useEffect(() => {
    const simulatePaymentCheck = async () => {
      const planStatus = false; // change to false to simulate failure

      if (planStatus) {
        console.log("Plan status after payment:", planStatus);
        Swal.fire({
          icon: "success",
          title: "Payment Successful!",
          text: "Your plan is now active.",
          confirmButtonColor: "#155efb",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Payment Failed",
          text: "We couldn’t verify your payment. Please try again.",
          confirmButtonColor: "#e3342f",
        });
      }
    };

    simulatePaymentCheck();
  }, []);

  return (
    <div>
      <h1>Checking payment status...</h1>
    </div>
  );
}

export default Login;
