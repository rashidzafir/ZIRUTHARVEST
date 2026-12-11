export type Callback = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};
type Options = {
  key: string;
  amount: number;
  currency: string;
  order_id: string;
  name: string;
  description: string;
  prefill: { name: string; email: string; contact: string };
  theme: { color: string };
  modal: { ondismiss: () => void };
  handler: (result: Callback) => void;
};
type RazorpayConstructor = new (options: Options) => {
  open: () => void;
  on: (event: "payment.failed", handler: () => void) => void;
};
declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

let loading: Promise<RazorpayConstructor> | undefined;
export function loadRazorpay() {
  if (window.Razorpay) return Promise.resolve(window.Razorpay);
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const timer = window.setTimeout(() => finish(), 15000);
    function finish(razorpay?: RazorpayConstructor) {
      window.clearTimeout(timer);
      script.onload = script.onerror = null;
      if (razorpay) resolve(razorpay);
      else {
        script.remove();
        loading = undefined;
        reject(
          new Error("Razorpay is temporarily unavailable. Please try again."),
        );
      }
    }
    script.onload = () => finish(window.Razorpay);
    script.onerror = () => finish();
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    document.head.append(script);
  });
  return loading;
}
