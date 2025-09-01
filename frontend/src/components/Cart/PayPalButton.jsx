import React from 'react'
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

const PayPalButton = ({ amount, onSuccess, onError }) => {
  
  return (
    <PayPalScriptProvider 
      options={{ 
        clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID, // ✅ Fixed property name
      }}
    >
      <PayPalButtons 
        style={{ layout: "vertical" }}
        createOrder={(data, actions) => {
          return actions.order.create({
            purchase_units: [{
              amount: { 
                value: parseFloat(amount).toFixed(),
                currency_code: "USD" // ✅ Added currency code
              }
            }]
          });
        }}
        onApprove={(data, actions) => {
          return actions.order.capture().then((details) => {
            onSuccess(details); // ✅ Proper callback with details
          });
        }}
        onError={onError}
      />
    </PayPalScriptProvider>
  );
}

export default PayPalButton;