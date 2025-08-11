import React, { useState, useRef, useEffect } from 'react'
import { Send, Loader2 } from 'lucide-react'
import { useChat } from '../../contexts/ChatContext'
import { sendMessage } from '../../services/aiService'
import { generateId } from '../../utils/helpers'

const ChatInput = () => {
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const textareaRef = useRef(null)
  const { state, dispatch } = useChat()

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`
    }
  }, [input])

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!input.trim() || isLoading || !state.currentChatId) return

    const userMessage = {
      id: generateId(),
      content: input.trim(),
      role: 'user',
      timestamp: new Date().toISOString()
    }

    // Add user message
    dispatch({
      type: 'ADD_MESSAGE',
      payload: {
        chatId: state.currentChatId,
        message: userMessage
      }
    })

    setInput('')
    setIsLoading(true)

    try {
      // Get AI response
      const aiResponse = await sendMessage(userMessage.content)
      
      // Add AI response
      dispatch({
        type: 'ADD_MESSAGE',
        payload: {
          chatId: state.currentChatId,
          message: aiResponse
        }
      })
    } catch (error) {
      console.error('Error getting AI response:', error)
      
      // Add error message
      const errorMessage = {
        id: generateId(),
        content: "I'm sorry, I'm having trouble responding right now. Please try again.",
        role: 'assistant',
        timestamp: new Date().toISOString()
      }
      
      dispatch({
        type: 'ADD_MESSAGE',
        payload: {
          chatId: state.currentChatId,
          message: errorMessage
        }
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="border-t border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
      <form onSubmit={handleSubmit} className="p-4">
        <div className="relative flex items-end gap-3 max-w-4xl mx-auto">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isLoading ? "AI is thinking..." : "Message ChatGPT Clone..."}
            className="chat-input flex-1"
            disabled={isLoading}
            rows="1"
          />
          
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="send-button"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </div>
        
        <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-2">
          This is a demo interface. Press Enter to send, Shift+Enter for new line.
        </p>
      </form>
    </div>
  )
}

export default ChatInput