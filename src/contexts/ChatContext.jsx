import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { chatReducer, initialState } from '../reducers/chatReducer'
import { loadChats, saveChats } from '../utils/storage'

const ChatContext = createContext()

export const useChat = () => {
  const context = useContext(ChatContext)
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider')
  }
  return context
}

export const ChatProvider = ({ children }) => {
  const [state, dispatch] = useReducer(chatReducer, initialState)

  useEffect(() => {
    const savedData = loadChats()
    if (savedData.chats.length > 0) {
      dispatch({ type: 'LOAD_CHATS', payload: savedData })
    } else {
      dispatch({ type: 'CREATE_CHAT' })
    }
  }, [])

  useEffect(() => {
    if (state.chats.length > 0) {
      saveChats({
        chats: state.chats,
        currentChatId: state.currentChatId
      })
    }
  }, [state.chats, state.currentChatId])

  return (
    <ChatContext.Provider value={{ state, dispatch }}>
      {children}
    </ChatContext.Provider>
  )
}