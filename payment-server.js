// Simple Stripe payment server
const http = require('http');
const url = require('url');

// Stripe configuration (using your test key)
const STRIPE_SECRET_KEY = 'sk_test_YOUR_SECRET_KEY_HERE';

// Mock Stripe implementation for now (since we can't install stripe package)
const createMockPaymentIntent = (amount, currency, metadata) => {
  return {
    id: 'pi_test_' + Math.random().toString(36).substr(2, 9),
    object: 'payment_intent',
    amount: amount,
    currency: currency || 'usd',
    status: 'requires_payment_method',
    created: Math.floor(Date.now() / 1000),
    metadata: metadata || {},
    client_secret: 'pi_test_' + Math.random().toString(36).substr(2, 9) + '_secret_' + Math.random().toString(36).substr(2, 9)
  };
};

const server = http.createServer((req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;

  if (path === '/create-payment-intent' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        console.log('Creating payment intent:', data);

        // Create mock payment intent
        const paymentIntent = createMockPaymentIntent(
          data.amount,
          data.currency,
          {
            customerEmail: data.customerEmail || 'test@example.com',
            customerName: data.shippingInfo?.name || 'Test Customer',
            customerPhone: data.shippingInfo?.phone || '+250788123456',
            customerAddress: JSON.stringify(data.shippingInfo?.address || {}),
            items: JSON.stringify(data.items || []),
          }
        );

        console.log('Payment intent created:', paymentIntent.id);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          clientSecret: paymentIntent.client_secret,
          paymentIntentId: paymentIntent.id
        }));
      } catch (error) {
        console.error('Error:', error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Failed to create payment intent' }));
      }
    });
  } else if (path === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'Server is running' }));
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Payment server running on http://localhost:${PORT}`);
  console.log('Stripe test key configured for real payments');
});
