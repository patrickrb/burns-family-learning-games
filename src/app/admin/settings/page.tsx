"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Settings as SettingsIcon,
  Database,
  Users,
  Mail,
  Bell,
  Shield,
  Save,
} from "lucide-react"

export default function AdminSettingsPage() {
  const [siteName, setSiteName] = useState("Burns Family Games")
  const [maxUsersPerGame, setMaxUsersPerGame] = useState("100")
  const [enableRegistration, setEnableRegistration] = useState(true)
  const [enableEmailNotifications, setEnableEmailNotifications] = useState(false)
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    // Simulate saving
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setSaving(false)
    // In a real implementation, you would save to an API endpoint
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Site Settings</h2>
        <p className="mt-1 text-sm text-gray-600">
          Configure site-wide settings and preferences
        </p>
      </div>

      <div className="space-y-6">
        {/* General Settings */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <SettingsIcon className="h-5 w-5 text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900">General Settings</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Site Name
              </label>
              <Input
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                placeholder="Enter site name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Users Per Game
              </label>
              <Input
                type="number"
                value={maxUsersPerGame}
                onChange={(e) => setMaxUsersPerGame(e.target.value)}
                placeholder="Enter max users"
              />
              <p className="mt-1 text-xs text-gray-500">
                Maximum number of concurrent users allowed per game session
              </p>
            </div>
          </div>
        </Card>

        {/* User Settings */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Users className="h-5 w-5 text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900">User Settings</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Enable User Registration
                </label>
                <p className="text-xs text-gray-500">
                  Allow new users to register for accounts
                </p>
              </div>
              <button
                onClick={() => setEnableRegistration(!enableRegistration)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  enableRegistration ? "bg-blue-600" : "bg-gray-200"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    enableRegistration ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email Notifications
                </label>
                <p className="text-xs text-gray-500">
                  Send email notifications to users about their game activity
                </p>
              </div>
              <button
                onClick={() => setEnableEmailNotifications(!enableEmailNotifications)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  enableEmailNotifications ? "bg-blue-600" : "bg-gray-200"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    enableEmailNotifications ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </Card>

        {/* Database Settings */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Database className="h-5 w-5 text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900">Database Settings</h3>
          </div>

          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">Database Status</h4>
                  <p className="text-xs text-gray-500 mt-1">
                    Connection: <span className="text-green-600 font-semibold">Active</span>
                  </p>
                  <p className="text-xs text-gray-500">
                    Last backup: <span className="font-medium">Never</span>
                  </p>
                </div>
                <Button variant="outline" size="sm" disabled>
                  Backup Now
                </Button>
              </div>
            </div>

            <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
              <div className="flex items-start space-x-2">
                <Shield className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium text-yellow-900">
                    Maintenance Mode
                  </h4>
                  <p className="text-xs text-yellow-700 mt-1">
                    Enable maintenance mode to prevent users from accessing the site
                    while you perform updates
                  </p>
                  <Button variant="outline" size="sm" className="mt-2" disabled>
                    Enable Maintenance Mode
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Email Settings */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Mail className="h-5 w-5 text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900">Email Settings</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                SMTP Server
              </label>
              <Input
                type="text"
                placeholder="smtp.example.com"
                disabled
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  SMTP Port
                </label>
                <Input
                  type="number"
                  placeholder="587"
                  disabled
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  From Email
                </label>
                <Input
                  type="email"
                  placeholder="noreply@example.com"
                  disabled
                />
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="flex items-start space-x-2">
                <Bell className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium text-blue-900">
                    Email Configuration Not Set
                  </h4>
                  <p className="text-xs text-blue-700 mt-1">
                    Configure your email settings to enable notifications and
                    password reset functionality
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button
            onClick={handleSave}
            disabled={saving}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Save className="h-4 w-4 mr-2" />
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>
    </div>
  )
}
