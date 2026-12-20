// Hosted checkout. The redirect is never proof of payment.
export async function paymentLink(env, order, id) {
  const request = {
    headers: {
      Authorization: "Basic " + btoa(env.RAZORPAY_KEY_ID + ":" + env.RAZORPAY_KEY_SECRET),
      "Content-Type": "application/json",
    },
    signal: AbortSignal.timeout(9000),
    redirect: "error",
  };
  if (!id) {
    request.method = "POST";
    request.body = JSON.stringify({
      amount: order.total * 100,
      currency: "INR",
      reference_id: order.id,
      description: "Order " + order.id,
      accept_partial: false,
      expire_by: Math.floor(Date.now() / 1000) + 1800,
      notify: { email: false, sms: false },
      callback_method: "get",
      callback_url: new URL("/?payment=return", env.STORE_ORIGIN).href,
    });
  }
  const response = await fetch("https://api.razorpay.com/v1/payment_links" + (id ? "/" + id : ""), request);
  if (!response.ok) throw new Error("Payment provider unavailable");
  const link = await response.json();
  if (link.reference_id !== order.id || link.currency !== "INR" || link.amount !== order.total * 100 ||
      !/^plink_[a-zA-Z0-9]+$/.test(link.id) || (id && link.id !== id) ||
      (!id && (!/^https:\/\//.test(link.short_url) || link.status !== "created")) ||
      (link.status === "paid" && link.amount_paid !== link.amount)) {
    throw new Error("Payment verification failed");
  }
  return link;
}
