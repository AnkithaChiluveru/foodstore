import emailjs from "@emailjs/browser";

function SendOrderEmail({ cartItems, netAmount, gst, totalAmount, customerEmail, discountAmount }) {
  const sendEmail = () => {
    const templateParams = {
      orders: cartItems.map((item) => ({
        name: item.name,
        units: item.quantity,
        price: item.price,
       //image_url: `${window.location.origin}${item.image}`,

      })),
      
      order_id: Date.now(),
      totalAmount: totalAmount.toFixed(2),
      discountAmount: discountAmount?.toFixed(2) ?? "0.00",
      netAmount: netAmount.toFixed(2),
      gst: gst.toFixed(2),
      email: customerEmail,
    };

    emailjs
      .send(
        "service_6iyav01",
        "template_z14doem",
        templateParams,
        "N8iJAkIKntn7palIp"
      )
      .then(() => {
        alert("Email sent successfully!");
      });
  };

  return <button onClick={sendEmail}>Send Order Email</button>;
}

export default SendOrderEmail;

