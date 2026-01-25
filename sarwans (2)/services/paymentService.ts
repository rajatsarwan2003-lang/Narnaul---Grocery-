
import { PaymentSuccessResponse, PricingPlan } from "../types";
import { APP_NAME, OWNER_CREDIT, RAZORPAY_KEY_ID } from "../constants";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export class PaymentService {
  initiatePayment(
    plan: PricingPlan,
    onSuccess: (response: PaymentSuccessResponse) => void,
    onCancel?: () => void
  ) {
    if (!window.Razorpay) {
      alert("Razorpay SDK failed to load. Please check your internet connection.");
      return;
    }

    const options = {
      key: RAZORPAY_KEY_ID,
      amount: plan.price * 100, // Amount in paise
      currency: "INR",
      name: APP_NAME,
      description: `${plan.name} - ${OWNER_CREDIT}`,
      image: "https://via.placeholder.com/128", // App Logo placeholder
      handler: function (response: any) {
        onSuccess(response as PaymentSuccessResponse);
      },
      prefill: {
        name: "Sarwans User",
        email: "user@sarwans.com",
        contact: "9999999999",
      },
      theme: {
        color: "#4f46e5", // Indigo-600 to match branding
      },
      modal: {
        ondismiss: function () {
          if (onCancel) onCancel();
        },
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  }
}

export const paymentService = new PaymentService();
