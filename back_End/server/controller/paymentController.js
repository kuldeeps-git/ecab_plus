// const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// exports.addCard = async (req, res) => {
//     try {
//         const {
//             paymentMethodId,
//             customerId
//         } = req.body;

//         // Attach the PaymentMethod to the customer
//         const paymentMethod = await stripe.paymentMethods.attach(paymentMethodId, {
//             customer: customerId,
//         });

//         // Set the PaymentMethod as the default for the customer
//         await stripe.customers.update(customerId, {
//             invoice_settings: {
//                 default_payment_method: paymentMethod.id,
//             },
//         });

//         res.status(200).json({
//             success: true,
//             message: 'Card added successfully.'
//         });
//     } catch (error) {
//         console.error('Error adding card:', error);
//         res.status(500).json({
//             success: false,
//             message: 'Failed to add card.'
//         });
//     }
// };