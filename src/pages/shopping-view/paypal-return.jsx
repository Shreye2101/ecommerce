import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

function PaypalReturnPage() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const token = params.get("token"); // Correct param from PayPal redirect

  useEffect(() => {
    if (token) {
      // Call backend to capture the PayPal payment
      axios
        .get(`${import.meta.env.VITE_BACKEND_URL}/api/paypal/execute-payment?token=${token}`)
        .then((res) => {
          if (res.data.success) {
            // You may want to store order status or update Redux here if needed
            sessionStorage.removeItem("currentOrderId");
            window.location.href = "/shop/payment-success";
          } else {
            console.error("Payment failed:", res.data);
            // Optional: Redirect to error page or show message
          }
        })
        .catch((err) => {
          console.error("Capture error:", err);
          // Optional: Show error message or redirect
        });
    }
  }, [token]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Processing Payment... Please wait!</CardTitle>
      </CardHeader>
    </Card>
  );
}

export default PaypalReturnPage;
