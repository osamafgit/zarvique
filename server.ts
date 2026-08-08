import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { STORE_CONFIG, BENEFITS_DATA, INGREDIENTS_DATA, REVIEWS_DATA } from './src/config/storeConfig';
import { OrderPayload, OrderResponse, ReviewItem } from './src/types';

// In-memory store for orders and customer reviews during server session
const orderDatabase: Array<{
  id: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  quantity: number;
  productOptionId: string;
  notes?: string;
  paymentMethod: string;
  totalAmount: number;
  discountAmount: number;
  createdAt: string;
  status: string;
}> = [];

let mutableReviewsList: ReviewItem[] = [...REVIEWS_DATA];

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to parse JSON and URL-encoded forms
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Helper for input sanitization
  const sanitize = (text: string) => {
    if (!text) return '';
    return text
      .trim()
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;');
  };

  // API 1: Healthcheck
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', brand: 'ZARVIQUE Hair Growth Oil', timestamp: new Date().toISOString() });
  });

  // API 2: Get Store Configuration & Catalog Data
  app.get('/api/config', (req: Request, res: Response) => {
    res.json({
      config: STORE_CONFIG,
      benefits: BENEFITS_DATA,
      ingredients: INGREDIENTS_DATA,
      reviews: mutableReviewsList,
      totalOrdersPlaced: orderDatabase.length + 1420 // baseline trust counter
    });
  });

  // API 3: Process New Customer Order
  app.post('/api/orders', (req: Request, res: Response) => {
    try {
      const payload: OrderPayload = req.body;

      const customerName = sanitize(payload.customerName);
      const phone = sanitize(payload.phone);
      const city = sanitize(payload.city);
      const address = sanitize(payload.address);
      const notes = sanitize(payload.notes || '');
      const quantity = Math.max(1, Number(payload.quantity) || 1);
      const optionId = payload.productOptionId || 'zarvique-100ml';
      const paymentMethod = payload.paymentMethod || 'COD';

      // Basic backend validation
      if (!customerName || customerName.length < 2) {
        return res.status(400).json({ success: false, message: 'Please provide a valid full name.' });
      }

      if (!phone || phone.replace(/\D/g, '').length < 10) {
        return res.status(400).json({ success: false, message: 'Please enter a valid Pakistani phone or WhatsApp number.' });
      }

      if (!city) {
        return res.status(400).json({ success: false, message: 'Please select or enter your city.' });
      }

      if (!address || address.length < 5) {
        return res.status(400).json({ success: false, message: 'Please enter a complete delivery address.' });
      }

      // Calculate total price based on option
      const selectedOption = STORE_CONFIG.options.find(o => o.id === optionId) || STORE_CONFIG.options[0];
      const subtotal = selectedOption.price * quantity;
      const discount = payload.promoCode?.toUpperCase() === 'ZARVIQUE10' ? Math.round(subtotal * 0.1) : 0;
      const totalAmount = subtotal - discount + STORE_CONFIG.deliveryCharge;

      // Generate random order reference code
      const orderNum = Math.floor(10000 + Math.random() * 90000);
      const orderId = `ZAR-${orderNum}`;
      const createdAt = new Date().toLocaleString('en-PK', { timeZone: 'Asia/Karachi' });

      const newOrder = {
        id: orderId,
        customerName,
        phone,
        city,
        address,
        quantity,
        productOptionId: optionId,
        notes,
        paymentMethod,
        totalAmount,
        discountAmount: discount,
        createdAt,
        status: 'Confirmed - Pending Dispatch'
      };

      orderDatabase.push(newOrder);

      const responseData: OrderResponse = {
        success: true,
        orderId,
        message: 'Order placed successfully! Cash on Delivery confirmed.',
        orderSummary: {
          customerName,
          phone,
          city,
          address,
          itemsCount: quantity,
          totalAmount,
          paymentMethod: paymentMethod === 'COD' ? 'Cash on Delivery' : 'WhatsApp Checkout',
          createdAt
        }
      };

      return res.json(responseData);
    } catch (err) {
      console.error('Order Error:', err);
      return res.status(500).json({ success: false, message: 'Server error processing order. Please try again or order on WhatsApp.' });
    }
  });

  // API 4: Get All Orders (Internal / Debug)
  app.get('/api/orders', (req: Request, res: Response) => {
    res.json({
      count: orderDatabase.length,
      orders: orderDatabase
    });
  });

  // API 5: Post Customer Review
  app.post('/api/reviews', (req: Request, res: Response) => {
    try {
      const { author, city, rating, comment } = req.body;
      const cleanAuthor = sanitize(author || 'Anonymous');
      const cleanCity = sanitize(city || 'Pakistan');
      const cleanComment = sanitize(comment || '');
      const numRating = Math.min(5, Math.max(1, Number(rating) || 5));

      if (!cleanComment || cleanComment.length < 5) {
        return res.status(400).json({ success: false, message: 'Please write a brief review comment.' });
      }

      const newReview: ReviewItem = {
        id: `rev-${Date.now()}`,
        author: cleanAuthor,
        city: cleanCity,
        rating: numRating,
        date: 'Just now',
        verified: true,
        comment: cleanComment,
        recommended: true
      };

      mutableReviewsList.unshift(newReview);
      return res.json({ success: true, review: newReview, message: 'Thank you for your review!' });
    } catch (err) {
      return res.status(500).json({ success: false, message: 'Failed to add review.' });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[ZARVIQUE Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
