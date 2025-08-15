import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

function PaymentSuccessPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const token = query.get("token"); // PayPal order ID or payment ID
    const payerID = query.get("PayerID"); // sometimes required

    if (!token) {
      setError("No payment token found.");
      setLoading(false);
      return;
    }

    async function capturePayment() {
      try {
        const response =  await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/shop/order/capture`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ token, payerID }),
        });

        const data = await response.json();

        if (data.success) {
          setLoading(false);
        } else {
          setError(data.message || "Failed to capture payment.");
          setLoading(false);
        }
      } catch (err) {
        setError("Error capturing payment.");
        setLoading(false);
      }
    }

    capturePayment();
  }, []);

  if (loading) {
    return (
      <Card className="p-10">
        <CardHeader className="p-0">
          <CardTitle className="text-4xl">Processing your payment...</CardTitle>
        </CardHeader>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="p-10">
        <CardHeader className="p-0">
          <CardTitle className="text-4xl text-red-600">Payment Failed</CardTitle>
        </CardHeader>
        <p className="mt-4">{error}</p>
        <Button className="mt-5" onClick={() => navigate("/shop/cart")}>
          Return to Cart
        </Button>
      </Card>
    );
  }

  return (
    <Card className="p-10">
      <CardHeader className="p-0">
        <CardTitle className="text-4xl">Payment is successful!</CardTitle>
      </CardHeader>
      <Button className="mt-5" onClick={() => navigate("/shop/account")}>
        View Orders
      </Button>
    </Card>
  );
}

export default PaymentSuccessPage;
