# Kigali Tech Store

A full-featured e-commerce Single Page Application (SPA) built with Vue 3, designed for Kigali Tech Store - a fictional online shop selling gadgets and electronics in Kigali, Rwanda.

## 🌟 Features

### Core E-commerce Functionality
- **Product Catalog**: Dynamic product listings from Fake Store API
- **Shopping Cart**: Add/remove/update quantities with localStorage persistence
- **Wishlist**: Save favorite products with toggle functionality
- **User Authentication**: Login/register with mock JWT authentication
- **Checkout Process**: Complete order flow with payment integration
- **Order Management**: View order history and track orders
- **Profile Management**: User settings and preferences

### Technical Features
- **Vue 3** with Composition API
- **Vue Router 4** with nested routes and navigation guards
- **Pinia** for state management
- **Axios** for API integration
- **Responsive Design** with mobile-first approach
- **Accessibility** with ARIA labels and keyboard navigation
- **Performance** with lazy loading and optimization
- **Kigali/Rwanda Theme** with colors inspired by Rwanda flag

## 🛠️ Technology Stack

- **Frontend**: Vue 3, TypeScript, Vite
- **Routing**: Vue Router 4
- **State Management**: Pinia
- **HTTP Client**: Axios
- **Styling**: Plain CSS (no frameworks)
- **API**: Fake Store API (https://fakestoreapi.com)
- **Payment**: Stripe integration (test mode)

## 📁 Project Structure

```
src/
├── components/          # Reusable Vue components
│   ├── Header.vue
│   ├── Footer.vue
│   ├── ProductCard.vue
│   └── LoadingSpinner.vue
├── views/              # Page components
│   ├── Home.vue
│   ├── ProductsLayout.vue
│   ├── ProductsList.vue
│   ├── ProductDetail.vue
│   ├── Cart.vue
│   ├── Wishlist.vue
│   ├── Login.vue
│   ├── Register.vue
│   ├── Checkout.vue
│   ├── ProfileLayout.vue
│   ├── ProfileOrders.vue
│   ├── ProfileWishlist.vue
│   ├── ProfileSettings.vue
│   ├── OrderSuccess.vue
│   └── NotFound.vue
├── stores/             # Pinia stores
│   ├── cart.ts
│   ├── wishlist.ts
│   ├── auth.ts
│   └── products.ts
├── services/           # API services
│   └── api.ts
├── router/             # Vue Router configuration
│   └── index.ts
├── App.vue            # Main application component
└── main.ts            # Application entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd kigali-tech-store

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
# Build the application
npm run build

# Preview the production build
npm run preview
```

## 📱 Available Routes

| Route | Description | Authentication Required |
|-------|-------------|------------------------|
| `/` | Home page with featured products | No |
| `/products` | Product listing with filters | No |
| `/products/:id` | Product detail page | No |
| `/products/category/:category` | Products by category | No |
| `/cart` | Shopping cart | No |
| `/wishlist` | Wishlist page | No |
| `/login` | User login | No |
| `/register` | User registration | No |
| `/checkout` | Checkout process | Yes |
| `/profile` | User profile dashboard | Yes |
| `/profile/orders` | Order history | Yes |
| `/profile/wishlist` | Profile wishlist | Yes |
| `/profile/settings` | Account settings | Yes |
| `/order-success` | Order confirmation | Yes |
| `/*` | 404 Not Found page | No |

## 🛒 E-commerce Features

### Shopping Cart
- Add/remove products
- Update quantities
- Calculate totals (subtotal, tax, shipping)
- Persist data in localStorage
- Clear cart functionality

### Wishlist
- Add/remove products from wishlist
- Move items to cart
- View wishlist statistics
- Clear wishlist functionality

### User Authentication
- Mock JWT authentication
- Login/register forms
- Session persistence
- Protected routes with guards

### Checkout Process
- Shipping information form
- Payment information (mock Stripe integration)
- Order summary
- Order confirmation

### Product Management
- Fetch products from Fake Store API
- Product filtering and sorting
- Search functionality
- Category browsing
- Product details view

## 🎨 Design & Theming

### Kigali/Rwanda Theme
- **Primary Colors**: Green (#006633) inspired by Rwanda flag
- **Secondary Colors**: Gold (#FFD700) accents
- **Typography**: Clean, modern sans-serif fonts
- **Layout**: Responsive grid system
- **Components**: Consistent design language

### Responsive Design
- Mobile-first approach
- Breakpoints: 480px, 768px, 1024px
- Touch-friendly interfaces
- Optimized for all screen sizes

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=https://fakestoreapi.com
VITE_STRIPE_PUBLIC_KEY=pk_test_your_stripe_key_here
```

### API Configuration
The application uses the Fake Store API for product data:
- Products: `https://fakestoreapi.com/products`
- Categories: `https://fakestoreapi.com/products/categories`
- Products by category: `https://fakestoreapi.com/products/category/{category}`

## 🧪 Testing

### Development Testing
```bash
# Run development server
npm run dev

# Type checking
npm run type-check
```

### Build Testing
```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Deployment

### Netlify Deployment
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy automatically on push to main branch

### Vercel Deployment
1. Connect your repository to Vercel
2. Vercel will automatically detect Vue.js project
3. Configure build settings if needed
4. Deploy automatically

### Manual Deployment
```bash
# Build the application
npm run build

# Deploy the dist folder to your hosting service
```

## 🔑 API Keys & Configuration

### Stripe Integration (Optional)
For real payment processing:
1. Create a Stripe account
2. Get your public and secret keys
3. Add public key to environment variables
4. Implement backend payment processing

### Email Service (Optional)
For order confirmations:
1. Set up email service (SendGrid, Mailgun, etc.)
2. Configure SMTP settings
3. Implement email templates

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Fake Store API](https://fakestoreapi.com/) for providing product data
- Vue.js team for the amazing framework
- Rwanda flag colors for design inspiration
- Kigali tech community for inspiration

## 📞 Support

For support or questions:
- Email: info@kigalitechstore.rw
- Phone: +250 788 123 456
- Address: KN 4 Ave, Kigali, Rwanda

---

**Made with ❤️ in Kigali, Rwanda**
