const express = require('express')
const stripe = require('stripe')('sk_test_YOUR_SECRET_KEY_HERE')
const cors = require('cors')

const app = express()
const PORT = 3000

// Middleware
app.use(cors())
app.use(express.json())

// Create payment intent endpoint
app.post('/create-payment-intent', async (req, res) => {
  try {
    const { amount, currency, customerEmail, shippingInfo, items } = req.body

    // Create payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        customerEmail,
        customerName: shippingInfo.name,
        customerPhone: shippingInfo.phone,
        customerAddress: JSON.stringify(shippingInfo.address),
        items: JSON.stringify(items),
      },
    })

    res.json({
      clientSecret: paymentIntent.client_secret,
    })
  } catch (error) {
    console.error('Error creating payment intent:', error)
    res.status(500).json({ error: 'Failed to create payment intent' })
  }
})

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
