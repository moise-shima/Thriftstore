<template>
  <div class="profile-settings">
    <h2>Account Settings</h2>
    
    <div class="settings-content">
      <!-- Personal Information -->
      <div class="settings-section">
        <h3>Personal Information</h3>
        <form @submit.prevent="updatePersonalInfo" class="settings-form">
          <div class="form-row">
            <div class="form-group">
              <label for="firstName">First Name</label>
              <input
                id="firstName"
                v-model="personalInfo.firstName"
                type="text"
                placeholder="Enter your first name"
              />
            </div>
            <div class="form-group">
              <label for="lastName">Last Name</label>
              <input
                id="lastName"
                v-model="personalInfo.lastName"
                type="text"
                placeholder="Enter your last name"
              />
            </div>
          </div>
          
          <div class="form-group">
            <label for="email">Email Address</label>
            <input
              id="email"
              v-model="personalInfo.email"
              type="email"
              placeholder="Enter your email"
              disabled
            />
            <small class="form-help">Email cannot be changed. Contact support if needed.</small>
          </div>
          
          <div class="form-group">
            <label for="phone">Phone Number</label>
            <input
              id="phone"
              v-model="personalInfo.phone"
              type="tel"
              placeholder="+250 7xx xxx xxx"
            />
          </div>
          
          <button type="submit" class="btn btn-primary" :disabled="isUpdating">
            <span v-if="isUpdating">🔄 Updating...</span>
            <span v-else>Update Information</span>
          </button>
        </form>
      </div>
      
      <!-- Password Change -->
      <div class="settings-section">
        <h3>Change Password</h3>
        <form @submit.prevent="changePassword" class="settings-form">
          <div class="form-group">
            <label for="currentPassword">Current Password</label>
            <div class="password-input">
              <input
                id="currentPassword"
                v-model="passwordForm.currentPassword"
                :type="showCurrentPassword ? 'text' : 'password'"
                placeholder="Enter current password"
              />
              <button
                type="button"
                @click="showCurrentPassword = !showCurrentPassword"
                class="password-toggle"
              >
                {{ showCurrentPassword ? '👁️' : '🙈' }}
              </button>
            </div>
          </div>
          
          <div class="form-group">
            <label for="newPassword">New Password</label>
            <div class="password-input">
              <input
                id="newPassword"
                v-model="passwordForm.newPassword"
                :type="showNewPassword ? 'text' : 'password'"
                placeholder="Enter new password"
              />
              <button
                type="button"
                @click="showNewPassword = !showNewPassword"
                class="password-toggle"
              >
                {{ showNewPassword ? '👁️' : '🙈' }}
              </button>
            </div>
            <small class="form-help">Password must be at least 8 characters long</small>
          </div>
          
          <div class="form-group">
            <label for="confirmPassword">Confirm New Password</label>
            <div class="password-input">
              <input
                id="confirmPassword"
                v-model="passwordForm.confirmPassword"
                :type="showConfirmPassword ? 'text' : 'password'"
                placeholder="Confirm new password"
              />
              <button
                type="button"
                @click="showConfirmPassword = !showConfirmPassword"
                class="password-toggle"
              >
                {{ showConfirmPassword ? '👁️' : '🙈' }}
              </button>
            </div>
          </div>
          
          <button type="submit" class="btn btn-primary" :disabled="isChangingPassword || !isPasswordFormValid">
            <span v-if="isChangingPassword">🔄 Changing Password...</span>
            <span v-else>Change Password</span>
          </button>
        </form>
      </div>
      
      <!-- Preferences -->
      <div class="settings-section">
        <h3>Preferences</h3>
        <div class="preferences-form">
          <div class="preference-item">
            <label class="checkbox-label">
              <input v-model="preferences.emailNotifications" type="checkbox" />
              <span class="checkmark"></span>
              <div class="preference-content">
                <h4>Email Notifications</h4>
                <p>Receive order updates and promotional emails</p>
              </div>
            </label>
          </div>
          
          <div class="preference-item">
            <label class="checkbox-label">
              <input v-model="preferences.smsNotifications" type="checkbox" />
              <span class="checkmark"></span>
              <div class="preference-content">
                <h4>SMS Notifications</h4>
                <p>Get text messages for order status updates</p>
              </div>
            </label>
          </div>
          
          <div class="preference-item">
            <label class="checkbox-label">
              <input v-model="preferences.newsletter" type="checkbox" />
              <span class="checkmark"></span>
              <div class="preference-content">
                <h4>Newsletter</h4>
                <p>Subscribe to our weekly newsletter for deals and updates</p>
              </div>
            </label>
          </div>
          
          <button @click="updatePreferences" class="btn btn-primary" :disabled="isUpdatingPreferences">
            <span v-if="isUpdatingPreferences">🔄 Updating...</span>
            <span v-else>Save Preferences</span>
          </button>
        </div>
      </div>
      
      <!-- Account Actions -->
      <div class="settings-section danger-zone">
        <h3>Account Actions</h3>
        <div class="danger-actions">
          <div class="action-item">
            <div class="action-info">
              <h4>Export Your Data</h4>
              <p>Download a copy of your personal information and order history</p>
            </div>
            <button @click="exportData" class="btn btn-outline">Export Data</button>
          </div>
          
          <div class="action-item">
            <div class="action-info">
              <h4>Delete Account</h4>
              <p>Permanently delete your account and all associated data</p>
            </div>
            <button @click="deleteAccount" class="btn btn-secondary">Delete Account</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()

const isUpdating = ref(false)
const isChangingPassword = ref(false)
const isUpdatingPreferences = ref(false)

const showCurrentPassword = ref(false)
const showNewPassword = ref(false)
const showConfirmPassword = ref(false)

const personalInfo = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: ''
})

const passwordForm = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const preferences = ref({
  emailNotifications: true,
  smsNotifications: false,
  newsletter: true
})

const isPasswordFormValid = computed(() => {
  return passwordForm.value.currentPassword &&
         passwordForm.value.newPassword &&
         passwordForm.value.confirmPassword &&
         passwordForm.value.newPassword === passwordForm.value.confirmPassword &&
         passwordForm.value.newPassword.length >= 8
})

const updatePersonalInfo = async () => {
  isUpdating.value = true
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Update user info in store
    if (authStore.user) {
      authStore.user.name = `${personalInfo.value.firstName} ${personalInfo.value.lastName}`
      localStorage.setItem('user', JSON.stringify(authStore.user))
    }
    
    alert('Personal information updated successfully!')
  } catch (error) {
    alert('Failed to update personal information. Please try again.')
  } finally {
    isUpdating.value = false
  }
}

const changePassword = async () => {
  if (!isPasswordFormValid.value) {
    alert('Please fill in all password fields correctly.')
    return
  }
  
  isChangingPassword.value = true
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    alert('Password changed successfully!')
    
    // Clear form
    passwordForm.value = {
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    }
  } catch (error) {
    alert('Failed to change password. Please try again.')
  } finally {
    isChangingPassword.value = false
  }
}

const updatePreferences = async () => {
  isUpdatingPreferences.value = true
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Save preferences to localStorage
    localStorage.setItem('userPreferences', JSON.stringify(preferences.value))
    
    alert('Preferences updated successfully!')
  } catch (error) {
    alert('Failed to update preferences. Please try again.')
  } finally {
    isUpdatingPreferences.value = false
  }
}

const exportData = () => {
  const userData = {
    personalInfo: personalInfo.value,
    preferences: preferences.value,
    orders: JSON.parse(localStorage.getItem('orders') || '[]'),
    cart: JSON.parse(localStorage.getItem('cart') || '[]'),
    wishlist: JSON.parse(localStorage.getItem('wishlist') || '[]')
  }
  
  const dataStr = JSON.stringify(userData, null, 2)
  const dataBlob = new Blob([dataStr], { type: 'application/json' })
  const url = URL.createObjectURL(dataBlob)
  
  const link = document.createElement('a')
  link.href = url
  link.download = `kigali-tech-store-data-${Date.now()}.json`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

const deleteAccount = () => {
  if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
    if (confirm('This will permanently delete all your data. Are you absolutely sure?')) {
      // Clear all user data
      localStorage.removeItem('user')
      localStorage.removeItem('userPreferences')
      localStorage.removeItem('cart')
      localStorage.removeItem('wishlist')
      
      // Keep orders for record keeping but mark as deleted user
      
      // Logout and redirect
      authStore.logout()
      alert('Your account has been deleted successfully.')
    }
  }
}

onMounted(() => {
  // Load user data
  if (authStore.user) {
    const nameParts = authStore.user.name.split(' ')
    personalInfo.value = {
      firstName: nameParts[0] || '',
      lastName: nameParts.slice(1).join(' ') || '',
      email: authStore.user.email,
      phone: ''
    }
  }
  
  // Load preferences
  const savedPreferences = localStorage.getItem('userPreferences')
  if (savedPreferences) {
    preferences.value = { ...preferences.value, ...JSON.parse(savedPreferences) }
  }
})
</script>

<style scoped>
.profile-settings h2 {
  margin-bottom: 2rem;
  color: #333;
  font-size: 1.8rem;
}

.settings-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.settings-section {
  background: white;
  border: 1px solid #e9ecef;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.settings-section h3 {
  margin: 0 0 1.5rem 0;
  color: #333;
  font-size: 1.3rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #e9ecef;
}

.danger-zone {
  border-color: #dc3545;
}

.danger-zone h3 {
  color: #dc3545;
}

/* Form Styles */
.settings-form {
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

.form-group input:disabled {
  background: #f8f9fa;
  cursor: not-allowed;
  opacity: 0.7;
}

.form-help {
  color: #666;
  font-size: 0.8rem;
  margin-top: 0.25rem;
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

/* Preferences */
.preferences-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.preference-item {
  padding: 1rem;
  border: 1px solid #e9ecef;
  border-radius: 10px;
  transition: border-color 0.3s ease;
}

.preference-item:hover {
  border-color: #006633;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  cursor: pointer;
}

.checkbox-label input[type="checkbox"] {
  width: auto;
  margin: 0;
  margin-top: 2px;
}

.preference-content h4 {
  margin: 0 0 0.25rem 0;
  color: #333;
  font-size: 1rem;
}

.preference-content p {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
  line-height: 1.4;
}

/* Danger Zone */
.danger-actions {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.action-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border: 1px solid #e9ecef;
  border-radius: 10px;
}

.action-info h4 {
  margin: 0 0 0.25rem 0;
  color: #333;
  font-size: 1rem;
}

.action-info p {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .settings-section {
    padding: 1.5rem;
  }
  
  .form-row {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .action-item {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
  
  .action-item .btn {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .settings-section {
    padding: 1rem;
  }
  
  .settings-section h3 {
    font-size: 1.1rem;
  }
  
  .preference-item {
    padding: 0.75rem;
  }
  
  .action-item {
    padding: 0.75rem;
  }
}
</style>
