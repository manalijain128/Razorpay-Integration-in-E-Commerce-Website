import { instance } from "../server.js";
import crypto from "crypto";
export const paymentController = async (req, res) => {

    const options = {

        amount: req.body.amount * 100,
        currency: "INR",
    }


    const order = await instance.orders.create(options);
    res.status(200).json({
        success: true,
        order
    })




}


export const getKey = async (req, res) => {
    res.status(200).json({
        success: true,
        key: process.env.RAZORPAY_API_KEY
    })
}


export const paymentVerification = async (req, res) => {
    

    const {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_API_SECRET)
        .update(body)
        .digest("hex");

   if (expectedSignature === razorpay_signature) {
  return res.status(200).json({
    success: true,
    orderId: razorpay_order_id,
    paymentId: razorpay_payment_id,
  });
}

    return res.status(400).json({
        success: false,
        message: "Invalid Signature",
    });
};