<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <!-- Company Info -->
        <div class="footer-section">
          <h3>Kigali Tech Store</h3>
          <p>Your trusted partner for quality tech products in Rwanda. We offer the latest gadgets, electronics, and accessories at affordable prices.</p>
          <div class="social-links">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="WhatsApp">💬</a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="footer-section">
          <h4>Quick Links</h4>
          <ul class="footer-links">
            <li><router-link to="/">Home</router-link></li>
            <li><router-link to="/products">All Products</router-link></li>
            <li><router-link to="/cart">Shopping Cart</router-link></li>
            <li><router-link to="/wishlist">Wishlist</router-link></li>
            <li><router-link to="/profile">My Account</router-link></li>
          </ul>
        </div>

        <!-- Categories -->
        <div class="footer-section">
          <h4>Categories</h4>
          <ul class="footer-links">
            <li><router-link to="/products/category/electronics">Electronics</router-link></li>
            <li><router-link to="/products/category/jewelery">Jewelry</router-link></li>
            <li><router-link to="/products/category/men's clothing">Men's Clothing</router-link></li>
            <li><router-link to="/products/category/women's clothing">Women's Clothing</router-link></li>
          </ul>
        </div>

        <!-- Customer Service -->
        <div class="footer-section">
          <h4>Customer Service</h4>
          <ul class="footer-links">
            <li><router-link to="/contact">Contact Us</router-link></li>
            <li><router-link to="/shipping">Shipping Info</router-link></li>
            <li><router-link to="/returns">Returns & Exchanges</router-link></li>
            <li><router-link to="/faq">FAQ</router-link></li>
            <li><router-link to="/privacy">Privacy Policy</router-link></li>
            <li><router-link to="/terms">Terms of Service</router-link></li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div class="footer-section">
          <h4>Contact Info</h4>
          <div class="contact-info">
            <p>📍 KN 4 Ave, Kigali, Rwanda</p>
            <p>📞 +250 788 123 456</p>
            <p>📧 info@kigalitechstore.rw</p>
            <p>🕐 Mon-Sat: 8AM-6PM, Sun: 9AM-4PM</p>
          </div>
        </div>
      </div>

      <!-- Bottom Footer -->
      <div class="footer-bottom">
        <div class="payment-methods">
          <span>We accept:</span>
          <span class="payment-icon">💳</span>
          <span class="payment-icon">📱</span>
          <span class="payment-icon">💰</span>
        </div>
        <div class="copyright">
          <p>&copy; {{ currentYear }} Kigali Tech Store. All rights reserved.</p>
          <p>Made with ❤️ in Kigali, Rwanda</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const currentYear = computed(() => new Date().getFullYear())
</script>

<style scoped>
.footer {
  background: var(--rwanda-dark-blue);
  color: var(--rwanda-white);
  padding: 3rem 0 1rem;
  margin-top: auto;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.footer-section h3 {
  color: var(--rwanda-yellow);
  margin-bottom: 1rem;
  font-size: 1.5rem;
  font-weight: 700;
}

.footer-section h4 {
  color: var(--rwanda-yellow);
  margin-bottom: 1rem;
  font-size: 1.1rem;
  font-weight: 600;
}

.footer-section p {
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
  margin-bottom: 1rem;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-bottom: 0.5rem;
}

.footer-links a {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: all 0.2s ease;
  padding: 0.25rem 0;
  border-radius: 6px;
}

.footer-links a:hover {
  color: var(--rwanda-yellow);
  background: rgba(229, 190, 1, 0.1);
  transform: translateX(2px);
}

.social-links {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}

.social-links a {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  font-size: 1.3rem;
  transition: all 0.2s ease;
}

.social-links a:hover {
  background: var(--rwanda-yellow);
  color: var(--rwanda-dark-blue);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(229, 190, 1, 0.3);
}

.contact-info p {
  margin-bottom: 0.5rem;
  color: rgba(255, 255, 255, 0.8);
}

.footer-bottom {
  border-top: 2px solid var(--rwanda-green);
  padding-top: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.payment-methods {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.8);
}

.payment-icon {
  font-size: 1.5rem;
}

.copyright {
  text-align: right;
  color: rgba(255, 255, 255, 0.8);
}

.copyright p {
  margin: 0;
  font-size: 0.9rem;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1.5rem;
  }
  
  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }
  
  .copyright {
    text-align: center;
  }
}

@media (max-width: 480px) {
  .footer {
    padding: 2rem 0 1rem;
  }
  
  .footer-content {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .footer-section h3 {
    font-size: 1.3rem;
  }
  
  .footer-section h4 {
    font-size: 1rem;
  }
}
</style>
