import React, { useRef, useEffect } from 'react'
import MessageList from './MessageList'
import ChatInput from './ChatInput'
import WelcomeScreen from './WelcomeScreen'
import { useChat } from '../../contexts/ChatContext'
import { scrollToBottom } from '../../utils/helpers'

const ChatArea = () => {
  const { state } = useChat()
  const chatContainerRef = useRef(null)
  
  const currentChat = state.chats.find(chat => chat.id === state.currentChatId)
  
  useEffect(() => {
    if (chatContainerRef.current) {
      scrollToBottom(chatContainerRef.current, 'auto')
    }
  }, [currentChat?.messages])

  if (!currentChat) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center text-gray-500 dark:text-gray-400">
          <p>No chat selected</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div 
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto scrollbar-hide"
      >
        {currentChat.messages.length === 0 ? (
          <WelcomeScreen />
        ) : (
          <MessageList messages={currentChat.messages} />
        )}
      </div>
      
      <ChatInput />
    </div>
  )
}

export default ChatArea