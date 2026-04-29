<template>
  <div class="register">
    <div class="container">
      <div class="register-container">
        <div class="register-form-container">
          <div class="rwanda-flag-stripe"></div>
          <div class="register-header">
            <h1>Create Account</h1>
            <p>Join Kigali Tech Store today</p>
          </div>
          
          <form @submit.prevent="handleRegister" class="register-form">
            <div class="form-row">
              <div class="form-group">
                <label for="firstName">First Name</label>
                <input
                  id="firstName"
                  v-model="formData.firstName"
                  type="text"
                  required
                  placeholder="Enter your first name"
                  :disabled="authStore.isLoading"
                  class="form-input"
                />
              </div>
              
              <div class="form-group">
                <label for="lastName">Last Name</label>
                <input
                  id="lastName"
                  v-model="formData.lastName"
                  type="text"
                  required
                  placeholder="Enter your last name"
                  :disabled="authStore.isLoading"
                  class="form-input"
                />
              </div>
            </div>
            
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
              <label for="phone">Phone Number</label>
              <input
                id="phone"
                v-model="formData.phone"
                type="tel"
                placeholder="+250 7xx xxx xxx"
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
                  placeholder="Create a password"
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
              <div class="password-requirements">
                <p>Password must be at least 8 characters long</p>
              </div>
            </div>
            
            <div class="form-group">
              <label for="confirmPassword">Confirm Password</label>
              <div class="password-input">
                <input
                  id="confirmPassword"
                  v-model="formData.confirmPassword"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  required
                  placeholder="Confirm your password"
                  :disabled="authStore.isLoading"
                  class="form-input"
                />
                <button
                  type="button"
                  @click="showConfirmPassword = !showConfirmPassword"
                  class="password-toggle"
                  :disabled="authStore.isLoading"
                >
                  {{ showConfirmPassword ? '👁️' : '🙈' }}
                </button>
              </div>
            </div>
            
            <div class="form-options">
              <label class="checkbox-label">
                <input v-model="formData.agreeTerms" type="checkbox" required />
                <span class="checkmark"></span>
                I agree to the <a href="#" class="terms-link">Terms of Service</a> and <a href="#" class="terms-link">Privacy Policy</a>
              </label>
            </div>
            
            <div class="form-options">
              <label class="checkbox-label">
                <input v-model="formData.subscribeNewsletter" type="checkbox" />
                <span class="checkmark"></span>
                Subscribe to newsletter for exclusive deals
              </label>
            </div>
            
            <button
              type="submit"
              class="btn btn-primary register-btn"
              :disabled="authStore.isLoading || !isFormValid"
            >
              <span v-if="authStore.isLoading">🔄 Creating Account...</span>
              <span v-else>Create Account</span>
            </button>
            
            <div v-if="errorMessage" class="error-message">
              {{ errorMessage }}
            </div>
            
            <div v-if="successMessage" class="success-message">
              {{ successMessage }}
            </div>
          </form>
          
          <div class="login-link">
            <p>Already have an account? <router-link to="/login">Sign in</router-link></p>
          </div>
        </div>
        
        <div class="register-info">
          <div class="info-content">
            <h2>Join Our Community</h2>
            <p>Create an account to unlock exclusive benefits and features:</p>
            
            <div class="benefits">
              <div class="benefit">
                <div class="benefit-icon">🎁</div>
                <h3>Exclusive Offers</h3>
                <p>Get access to member-only deals and discounts</p>
              </div>
              <div class="benefit">
                <div class="benefit-icon">⚡</div>
                <h3>Faster Checkout</h3>
                <p>Save your addresses and payment methods for quick purchases</p>
              </div>
              <div class="benefit">
                <div class="benefit-icon">📋</div>
                <h3>Order Tracking</h3>
                <p>Track your orders and view purchase history</p>
              </div>
              <div class="benefit">
                <div class="benefit-icon">❤️</div>
                <h3>Wishlist</h3>
                <p>Save your favorite products and get notified about price drops</p>
              </div>
              <div class="benefit">
                <div class="benefit-icon">🎯</div>
                <h3>Personalized Recommendations</h3>
                <p>Get product suggestions based on your preferences</p>
              </div>
            </div>
            
            <div class="security-info">
              <h3>🔒 Your Information is Safe</h3>
              <p>We use industry-standard encryption to protect your personal data and never share it with third parties without your consent.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  agreeTerms: false,
  subscribeNewsletter: false
})

const showPassword = ref(false)
const showConfirmPassword = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const isFormValid = computed(() => {
  return formData.value.firstName &&
         formData.value.lastName &&
         formData.value.email &&
         formData.value.password &&
         formData.value.confirmPassword &&
         formData.value.agreeTerms &&
         formData.value.password === formData.value.confirmPassword &&
         formData.value.password.length >= 8
})

const handleRegister = async () => {
  errorMessage.value = ''
  successMessage.value = ''
  
  if (!isFormValid.value) {
    errorMessage.value = 'Please fill in all required fields correctly.'
    return
  }
  
  if (formData.value.password !== formData.value.confirmPassword) {
    errorMessage.value = 'Passwords do not match.'
    return
  }
  
  try {
    const fullName = `${formData.value.firstName} ${formData.value.lastName}`
    const result = await authStore.register(fullName, formData.value.email, formData.value.password)
    
    if (result.success) {
      successMessage.value = 'Account created successfully! Redirecting to your account...'
      setTimeout(() => {
        router.push('/')
      }, 2000)
    } else {
      errorMessage.value = result.error || 'Registration failed. Please try again.'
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
.register {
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

.register-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  min-height: 700px;
}

/* Register Form Container */
.register-form-container {
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-height: 700px;
  overflow-y: auto;
}

.register-header {
  text-align: center;
  margin-bottom: 2rem;
}

.register-header h1 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
  color: #333;
}

.register-header p {
  color: #666;
  font-size: 1rem;
}

/* Form Styles */
.register-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-weight: 600;
  color: #333;
  font-size: 0.9rem;
}

.form-group input {
  padding: 0.75rem 1rem;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}

.form-group input:focus {
  outline: none;
  border-color: #006633;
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

.password-requirements {
  margin-top: 0.25rem;
}

.password-requirements p {
  font-size: 0.8rem;
  color: #666;
  margin: 0;
}

.form-options {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  cursor: pointer;
  font-size: 0.9rem;
  color: #666;
  line-height: 1.4;
}

.checkbox-label input[type="checkbox"] {
  width: auto;
  margin: 0;
  margin-top: 2px;
}

.terms-link {
  color: #006633;
  text-decoration: none;
}

.terms-link:hover {
  text-decoration: underline;
}

.register-btn {
  padding: 1rem;
  font-size: 1.1rem;
  font-weight: 600;
  margin-top: 1rem;
}

.register-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error-message {
  background: #f8d7da;
  color: #721c24;
  padding: 0.75rem;
  border-radius: 8px;
  text-align: center;
  font-size: 0.9rem;
}

.success-message {
  background: #d4edda;
  color: #155724;
  padding: 0.75rem;
  border-radius: 8px;
  text-align: center;
  font-size: 0.9rem;
}

.login-link {
  text-align: center;
  margin-top: 1.5rem;
}

.login-link p {
  color: #666;
  font-size: 0.9rem;
}

.login-link a {
  color: #006633;
  text-decoration: none;
  font-weight: 600;
}

.login-link a:hover {
  text-decoration: underline;
}

/* Register Info */
.register-info {
  background: linear-gradient(135deg, #006633 0%, #004d26 100%);
  color: white;
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.info-content h2 {
  font-size: 1.8rem;
  margin-bottom: 1rem;
  color: #FFD700;
}

.info-content > p {
  margin-bottom: 2rem;
  font-size: 1rem;
  opacity: 0.9;
  line-height: 1.5;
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
}

.benefit p {
  margin: 0;
  font-size: 0.9rem;
  opacity: 0.9;
  line-height: 1.4;
}

.security-info {
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 10px;
  margin-top: auto;
}

.security-info h3 {
  margin: 0 0 0.5rem 0;
  color: #FFD700;
  font-size: 1.1rem;
}

.security-info p {
  margin: 0;
  font-size: 0.9rem;
  opacity: 0.9;
  line-height: 1.4;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .register-container {
    grid-template-columns: 1fr;
    gap: 0;
    border-radius: 15px;
    overflow: hidden;
  }
  
  .register-form-container {
    padding: 2rem;
    max-height: none;
  }
  
  .form-row {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .register-header h1 {
    font-size: 1.5rem;
  }
  
  .register-info {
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
  .register-form-container {
    padding: 1.5rem;
  }
  
  .register-info {
    padding: 1.5rem;
  }
  
  .register-header h1 {
    font-size: 1.3rem;
  }
  
  .register-btn {
    font-size: 1rem;
  }
  
  .security-info {
    padding: 1rem;
  }
}
</style>
