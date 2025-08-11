import React from 'react'
import { X, Palette, Type, User } from 'lucide-react'
import { useSettings } from '../../contexts/SettingsContext'

const SettingsModal = ({ isOpen, onClose }) => {
  const { settings, updateSettings, resetSettings } = useSettings()

  if (!isOpen) return null

  const handleColorChange = (e) => {
    updateSettings({ userColor: e.target.value })
  }

  const handleFontSizeChange = (delta) => {
    const newSize = Math.max(12, Math.min(24, settings.fontSize + delta))
    updateSettings({ fontSize: newSize })
  }

  const handleNameChange = (field, value) => {
    updateSettings({ [field]: value })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Settings</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Appearance Section */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Palette className="w-5 h-5 text-primary-600" />
              <h3 className="text-lg font-medium">Appearance</h3>
            </div>
            
            <div className="space-y-4 pl-7">
              {/* Font Size */}
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Font Size</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleFontSizeChange(-1)}
                    className="w-8 h-8 rounded-lg border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    disabled={settings.fontSize <= 12}
                  >
                    -
                  </button>
                  <span className="text-sm font-mono min-w-[3rem] text-center">
                    {settings.fontSize}px
                  </span>
                  <button
                    onClick={() => handleFontSizeChange(1)}
                    className="w-8 h-8 rounded-lg border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    disabled={settings.fontSize >= 24}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Chat Color */}
              <div className="flex items-center justify-between">
                <label htmlFor="user-color" className="text-sm font-medium">
                  Your Message Color
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="user-color"
                    type="color"
                    value={settings.userColor}
                    onChange={handleColorChange}
                    className="w-10 h-10 rounded-lg border border-gray-300 dark:border-gray-600 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Personalization Section */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <User className="w-5 h-5 text-primary-600" />
              <h3 className="text-lg font-medium">Personalization</h3>
            </div>
            
            <div className="space-y-4 pl-7">
              {/* User Name */}
              <div className="flex items-center justify-between">
                <label htmlFor="user-name" className="text-sm font-medium">
                  Your Name
                </label>
                <input
                  id="user-name"
                  type="text"
                  value={settings.userName}
                  onChange={(e) => handleNameChange('userName', e.target.value)}
                  className="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Your name"
                />
              </div>

              {/* AI Name */}
              <div className="flex items-center justify-between">
                <label htmlFor="ai-name" className="text-sm font-medium">
                  AI Name
                </label>
                <input
                  id="ai-name"
                  type="text"
                  value={settings.aiName}
                  onChange={(e) => handleNameChange('aiName', e.target.value)}
                  className="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="AI name"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={resetSettings}
            className="flex-1 px-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Reset to Defaults
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 text-sm bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}

export default SettingsModal