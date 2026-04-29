<template>
  <div class="login">
    <div class="container">
      <div class="login-container">
        <div class="login-form-container">
          <div class="rwanda-flag-stripe"></div>
          <div class="login-header">
            <h1>Welcome Back</h1>
            <p>Login to your Kigali Tech Store account</p>
          </div>
          
          <form @submit.prevent="handleLogin" class="login-form">
            <div class="form-group">
              <label for="email">Email Address</label>
              <input
                id="email"
                v-model="formData.email"
                type="email"
                required
                placeholder="Enter your email"
                :disabled="authStore.isLoading"
                class="form-input"
              />
            </div>
            
            <div class="form-group">
              <label for="password">Password</label>
              <div class="password-input">
                <input
                  id="password"
                  v-model="formData.password"
                  :type="showPassword ? 'text' : 'password'"
                  required
                  placeholder="Enter your password"
                  :disabled="authStore.isLoading"
                  class="form-input"
                />
                <button
                  type="button"
                  @click="showPassword = !showPassword"
                  class="password-toggle"
                  :disabled="authStore.isLoading"
                >
                  {{ showPassword ? '👁️' : '🙈' }}
                </button>
              </div>
            </div>
            
            <div class="form-options">
              <label class="checkbox-label">
                <input v-model="formData.remember" type="checkbox" />
                <span class="checkmark"></span>
                Remember me
              </label>
              <a href="#" class="forgot-password">Forgot password?</a>
            </div>
            
            <button
              type="submit"
              class="btn btn-primary login-btn"
              :disabled="authStore.isLoading"
            >
              <span v-if="authStore.isLoading">🔄 Logging in...</span>
              <span v-else>Login</span>
            </button>
            
            <div v-if="errorMessage" class="error-message">
              {{ errorMessage }}
            </div>
          </form>
          
          <div class="login-divider">
            <span>OR</span>
          </div>
          
          <div class="social-login">
            <button type="button" class="btn btn-outline social-btn">
              📧 Continue with Email
            </button>
            <button type="button" class="btn btn-outline social-btn">
              📱 Continue with Phone
            </button>
          </div>
          
          <div class="signup-link">
            <p>Don't have an account? <router-link to="/register">Sign up</router-link></p>
          </div>
        </div>
        
        <div class="login-info">
          <div class="info-content">
            <h2>Why Shop With Us?</h2>
            <div class="benefits">
              <div class="benefit">
                <div class="benefit-icon">🚚</div>
                <h3>Fast Delivery</h3>
                <p>Free shipping on orders over $50 across Kigali</p>
              </div>
              <div class="benefit">
                <div class="benefit-icon">💰</div>
                <h3>Best Prices</h3>
                <p>Competitive prices on all tech products</p>
              </div>
              <div class="benefit">
                <div class="benefit-icon">🔒</div>
                <h3>Secure Shopping</h3>
                <p>Your payment information is always protected</p>
              </div>
              <div class="benefit">
                <div class="benefit-icon">🎧</div>
                <h3>Customer Support</h3>
                <p>24/7 assistance for all your shopping needs</p>
              </div>
            </div>
            
            <div class="test-account">
              <h3>Test Account</h3>
              <p>Use any email and password to test the login functionality</p>
              <div class="test-credentials">
                <p><strong>Email:</strong> test@example.com</p>
                <p><strong>Password:</strong> password123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const formData = ref({
  email: '',
  password: '',
  remember: false
})

const showPassword = ref(false)
const errorMessage = ref('')

const handleLogin = async () => {
  errorMessage.value = ''
  
  try {
    const result = await authStore.login(formData.value.email, formData.value.password)
    
    if (result.success) {
      const redirectPath = (route.query.redirect as string) || '/'
      router.push(redirectPath)
    } else {
      errorMessage.value = result.error || 'Login failed. Please try again.'
    }
  } catch (error) {
    errorMessage.value = 'An unexpected error occurred. Please try again.'
  }
}

onMounted(() => {
  // Redirect if already logged in
  if (authStore.isAuthenticated) {
    router.push('/')
  }
})
</script>

<style scoped>
.login {
  padding: 2rem 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  width: 100%;
}

.login-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  min-height: 600px;
}

/* Login Form Container */
.login-form-container {
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.login-header {
  text-align: center;
  margin-bottom: 2rem;
}

.login-header h1 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
  color: #333;
}

.login-header p {
  color: #666;
  font-size: 1rem;
}

/* Form Styles */
.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-weight: 600;
  color: var(--rwanda-dark-blue);
  font-size: 0.9rem;
}

.form-input {
  padding: 0.75rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.2s ease;
  background: var(--rwanda-white);
  color: var(--rwanda-dark-blue);
}

.form-input:focus {
  outline: none;
  border-color: var(--rwanda-blue);
  box-shadow: 0 0 0 3px var(--rwanda-blue);
}

.password-input {
  position: relative;
}

.password-toggle {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
  padding: 0.25rem;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-size: 0.9rem;
  color: #666;
}

.checkbox-label input[type="checkbox"] {
  width: auto;
  margin: 0;
}

.forgot-password {
  color: var(--rwanda-blue);
  text-decoration: none;
  font-size: 0.9rem;
  transition: all 0.2s ease;
}

.forgot-password:hover {
  color: var(--rwanda-yellow);
  transform: translateX(2px);
}

.login-btn {
  padding: 1rem;
  font-size: 1.1rem;
  font-weight: 600;
  margin-top: 1rem;
}

.error-message {
  background: rgba(220, 53, 69, 0.1);
  color: #dc3545;
  padding: 0.75rem;
  border-radius: 8px;
  text-align: center;
  font-size: 0.9rem;
  border: 1px solid rgba(220, 53, 69, 0.2);
}

.login-divider {
  text-align: center;
  margin: 1.5rem 0;
  position: relative;
}

.login-divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--rwanda-yellow);
}

.login-divider span {
  background: var(--rwanda-white);
  padding: 0 1rem;
  color: var(--rwanda-dark-blue);
  font-size: 0.9rem;
  opacity: 0.8;
}

.social-login {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.social-btn {
  padding: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.signup-link {
  text-align: center;
  margin-top: 1.5rem;
}

.signup-link p {
  color: var(--rwanda-dark-blue);
  font-size: 0.9rem;
  opacity: 0.8;
}

.signup-link a {
  color: var(--rwanda-blue);
  text-decoration: none;
  font-weight: 600;
  transition: all 0.2s ease;
}

.signup-link a:hover {
  color: var(--rwanda-yellow);
  transform: translateX(2px);
}

/* Login Info */
.login-info {
  background: var(--rwanda-blue);
  color: var(--rwanda-white);
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.info-content h2 {
  font-size: 1.8rem;
  margin-bottom: 2rem;
  color: var(--rwanda-yellow);
}

.benefits {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.benefit {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.benefit-icon {
  font-size: 1.5rem;
  min-width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.benefit h3 {
  margin: 0 0 0.25rem 0;
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
  color: var(--rwanda-white);
}

.benefit p {
  margin: 0;
  font-size: 0.9rem;
  opacity: 0.9;
  line-height: 1.5;
  color: var(--rwanda-white);
}

.test-account {
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 10px;
  margin-top: auto;
}

.test-account h3 {
  margin: 0 0 0.5rem 0;
  color: #FFD700;
  font-size: 1.1rem;
}

.test-account p {
  margin: 0 0 1rem 0;
  font-size: 0.9rem;
  opacity: 0.9;
}

.test-credentials {
  background: rgba(0, 0, 0, 0.2);
  padding: 1rem;
  border-radius: 8px;
}

.test-credentials p {
  margin: 0.25rem 0;
  font-size: 0.8rem;
  font-family: monospace;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .login-container {
    grid-template-columns: 1fr;
    gap: 0;
    border-radius: 15px;
    overflow: hidden;
  }
  
  .login-form-container {
    padding: 2rem;
  }
  
  .login-header h1 {
    font-size: 1.5rem;
  }
  
  .login-info {
    padding: 2rem;
  }
  
  .info-content h2 {
    font-size: 1.5rem;
  }
  
  .benefits {
    gap: 1rem;
  }
  
  .benefit {
    gap: 0.75rem;
  }
  
  .benefit-icon {
    font-size: 1.2rem;
    min-width: 35px;
    height: 35px;
  }
  
  .benefit h3 {
    font-size: 1rem;
  }
  
  .benefit p {
    font-size: 0.8rem;
  }
}

@media (max-width: 480px) {
  .login-form-container {
    padding: 1.5rem;
  }
  
  .login-info {
    padding: 1.5rem;
  }
  
  .login-header h1 {
    font-size: 1.3rem;
  }
  
  .form-options {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
  
  .social-login {
    gap: 0.75rem;
  }
  
  .test-account {
    padding: 1rem;
  }
}
</style>
