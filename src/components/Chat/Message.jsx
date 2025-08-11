import React from 'react'
import { User, Bot, Copy, Check } from 'lucide-react'
import { useSettings } from '../../contexts/SettingsContext'
import { formatTime } from '../../utils/helpers'
import { useState } from 'react'

const Message = ({ message, isLast }) => {
  const { settings } = useSettings()
  const [copied, setCopied] = useState(false)
  
  const isUser = message.role === 'user'
  
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy message:', error)
    }
  }

  return (
    <div className={`message-animation flex gap-4 ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* Avatar */}
      <div className="flex-shrink-0">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
          isUser 
            ? 'text-white' 
            : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
        }`} style={isUser ? { background: settings.userColor } : {}}>
          {isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
        </div>
      </div>

      {/* Message content */}
      <div className={`flex-1 min-w-0 ${isUser ? 'text-right' : ''}`}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {isUser ? settings.userName : settings.aiName}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {formatTime(message.timestamp)}
          </span>
        </div>

        <div className={`message-bubble group relative ${
          isUser ? 'user-message ml-12' : 'ai-message mr-12'
        }`}>
          <div 
            className="prose prose-sm max-w-none dark:prose-invert"
            dangerouslySetInnerHTML={{ 
              __html: message.content.replace(/\n/g, '<br>') 
            }}
          />
          
          {/* Copy button */}
          <button
            onClick={handleCopy}
            className={`absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1.5 rounded-lg bg-black/10 hover:bg-black/20 dark:bg-white/10 dark:hover:bg-white/20 transition-all ${
              isUser ? 'text-white' : 'text-gray-600 dark:text-gray-300'
            }`}
            title="Copy message"
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Message