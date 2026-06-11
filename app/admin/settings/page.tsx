'use client'

import { useState } from 'react'
import { AdminLayout } from '@/components/admin-layout'
import {
  Settings,
  Building2,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  MessageCircle,
  Moon,
  Sun,
  Bell,
  Save,
  RotateCcw,
} from 'lucide-react'

interface SettingsData {
  business: {
    name: string
    email: string
    phone: string
    whatsapp: string
    telegram: string
    address: string
  }
  social: {
    instagram: string
    facebook: string
  }
  theme: {
    mode: 'light' | 'dark' | 'auto'
    accentColor: string
  }
  notifications: {
    emailNotifications: boolean
    bookingNotifications: boolean
    reviewNotifications: boolean
    promotionalEmails: boolean
    weeklyReport: boolean
  }
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsData>({
    business: {
      name: 'Mehndi Studio',
      email: 'hello@mehndistudio.com',
      phone: '+1 (234) 567-8900',
      whatsapp: '+1 (234) 567-8900',
      telegram: '@mehndistudio',
      address: '123 Designer Lane, Fashion District, NY 10001',
    },
    social: {
      instagram: '@mehndistudio',
      facebook: 'mehndistudio',
    },
    theme: {
      mode: 'auto',
      accentColor: '#ec4899',
    },
    notifications: {
      emailNotifications: true,
      bookingNotifications: true,
      reviewNotifications: true,
      promotionalEmails: false,
      weeklyReport: true,
    },
  })

  const [hasChanges, setHasChanges] = useState(false)
  const [savedMessage, setSavedMessage] = useState(false)

  const handleBusinessChange = (field: keyof SettingsData['business'], value: string) => {
    setSettings((prev) => ({
      ...prev,
      business: { ...prev.business, [field]: value },
    }))
    setHasChanges(true)
  }

  const handleSocialChange = (field: keyof SettingsData['social'], value: string) => {
    setSettings((prev) => ({
      ...prev,
      social: { ...prev.social, [field]: value },
    }))
    setHasChanges(true)
  }

  const handleThemeChange = (field: keyof SettingsData['theme'], value: string) => {
    setSettings((prev) => ({
      ...prev,
      theme: { ...prev.theme, [field]: value as any },
    }))
    setHasChanges(true)
  }

  const handleNotificationChange = (field: keyof SettingsData['notifications']) => {
    setSettings((prev) => ({
      ...prev,
      notifications: { ...prev.notifications, [field]: !prev.notifications[field] },
    }))
    setHasChanges(true)
  }

  const handleSave = () => {
    // Save to backend/database
    console.log('Saving settings:', settings)
    setHasChanges(false)
    setSavedMessage(true)
    setTimeout(() => setSavedMessage(false), 3000)
  }

  const handleReset = () => {
    // Reset to previous state
    setHasChanges(false)
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2">Settings</h1>
          <p className="text-muted-foreground">Manage your business information and preferences</p>
        </div>

        {/* Save Message */}
        {savedMessage && (
          <div className="bg-green-100 text-green-800 px-4 py-3 rounded-lg flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-600" />
            <span className="text-sm font-medium">Settings saved successfully</span>
          </div>
        )}

        {/* Business Information Section */}
        <div className="bg-card rounded-lg border border-border p-6 space-y-6">
          <div className="flex items-center gap-3">
            <Building2 className="w-5 h-5 text-primary" />
            <h2 className="text-2xl font-bold">Business Information</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Business Name</label>
              <input
                type="text"
                value={settings.business.name}
                onChange={(e) => handleBusinessChange('name', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email
              </label>
              <input
                type="email"
                value={settings.business.email}
                onChange={(e) => handleBusinessChange('email', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Phone
              </label>
              <input
                type="tel"
                value={settings.business.phone}
                onChange={(e) => handleBusinessChange('phone', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                <span className="flex items-center gap-1">
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </span>
              </label>
              <input
                type="tel"
                value={settings.business.whatsapp}
                onChange={(e) => handleBusinessChange('whatsapp', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Telegram</label>
              <input
                type="text"
                placeholder="@username"
                value={settings.business.telegram}
                onChange={(e) => handleBusinessChange('telegram', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:outline-none transition-colors"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Address
              </label>
              <textarea
                value={settings.business.address}
                onChange={(e) => handleBusinessChange('address', e.target.value)}
                rows={3}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:outline-none transition-colors resize-none"
              />
            </div>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="bg-card rounded-lg border border-border p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 text-primary">📱</div>
            <h2 className="text-2xl font-bold">Social Media</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                <Instagram className="w-4 h-4" />
                Instagram
              </label>
              <input
                type="text"
                placeholder="@username"
                value={settings.social.instagram}
                onChange={(e) => handleSocialChange('instagram', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                <Facebook className="w-4 h-4" />
                Facebook
              </label>
              <input
                type="text"
                placeholder="username"
                value={settings.social.facebook}
                onChange={(e) => handleSocialChange('facebook', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Theme Settings Section */}
        <div className="bg-card rounded-lg border border-border p-6 space-y-6">
          <div className="flex items-center gap-3">
            <Sun className="w-5 h-5 text-primary" />
            <h2 className="text-2xl font-bold">Theme Settings</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-3">Color Mode</label>
              <div className="space-y-2">
                {['light', 'dark', 'auto'].map((mode) => (
                  <label key={mode} className="flex items-center gap-3 cursor-pointer p-2 rounded hover:bg-muted transition-colors">
                    <input
                      type="radio"
                      name="theme-mode"
                      value={mode}
                      checked={settings.theme.mode === mode}
                      onChange={(e) => handleThemeChange('mode', e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="capitalize font-medium">
                      {mode === 'auto' ? 'Auto (System)' : mode}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Accent Color</label>
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  {['#ec4899', '#f59e0b', '#06b6d4', '#3b82f6', '#8b5cf6'].map((color) => (
                    <button
                      key={color}
                      onClick={() => handleThemeChange('accentColor', color)}
                      className={`w-8 h-8 rounded-lg transition-all ${
                        settings.theme.accentColor === color
                          ? 'ring-2 ring-offset-2 ring-offset-background ring-foreground'
                          : 'opacity-60 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <input
                  type="color"
                  value={settings.theme.accentColor}
                  onChange={(e) => handleThemeChange('accentColor', e.target.value)}
                  className="w-12 h-10 rounded-lg border border-border cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Notification Settings Section */}
        <div className="bg-card rounded-lg border border-border p-6 space-y-6">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-primary" />
            <h2 className="text-2xl font-bold">Notification Settings</h2>
          </div>

          <div className="space-y-4">
            {[
              { key: 'emailNotifications', label: 'Email Notifications', description: 'Receive email updates' },
              { key: 'bookingNotifications', label: 'Booking Notifications', description: 'Get alerts for new bookings' },
              { key: 'reviewNotifications', label: 'Review Notifications', description: 'Be notified of new reviews' },
              { key: 'promotionalEmails', label: 'Promotional Emails', description: 'Receive promotional offers' },
              { key: 'weeklyReport', label: 'Weekly Report', description: 'Get weekly summary reports' },
            ].map((notif) => (
              <label
                key={notif.key}
                className="flex items-start gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={settings.notifications[notif.key as keyof SettingsData['notifications']]}
                  onChange={() =>
                    handleNotificationChange(notif.key as keyof SettingsData['notifications'])
                  }
                  className="w-4 h-4 mt-1"
                />
                <div>
                  <p className="font-semibold">{notif.label}</p>
                  <p className="text-sm text-muted-foreground">{notif.description}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 sticky bottom-6">
          <button
            onClick={handleSave}
            disabled={!hasChanges}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
              hasChanges
                ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                : 'bg-muted text-muted-foreground cursor-not-allowed'
            }`}
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>

          {hasChanges && (
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold border border-border hover:bg-muted transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

