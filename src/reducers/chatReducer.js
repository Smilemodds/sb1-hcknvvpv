import { generateId } from '../utils/helpers'

export const initialState = {
  chats: [],
  currentChatId: null,
  isLoading: false,
  error: null
}

const createNewChat = () => ({
  id: generateId(),
  title: 'New Chat',
  messages: [],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
})

export const chatReducer = (state, action) => {
  switch (action.type) {
    case 'LOAD_CHATS':
      return {
        ...state,
        chats: action.payload.chats,
        currentChatId: action.payload.currentChatId
      }

    case 'CREATE_CHAT': {
      const newChat = createNewChat()
      return {
        ...state,
        chats: [newChat, ...state.chats],
        currentChatId: newChat.id
      }
    }

    case 'SET_CURRENT_CHAT':
      return {
        ...state,
        currentChatId: action.payload
      }

    case 'ADD_MESSAGE': {
      const { chatId, message } = action.payload
      const updatedChats = state.chats.map(chat => {
        if (chat.id === chatId) {
          const isFirstMessage = chat.messages.length === 0
          const title = isFirstMessage ? 
            message.content.slice(0, 50) + (message.content.length > 50 ? '...' : '') : 
            chat.title

          return {
            ...chat,
            title,
            messages: [...chat.messages, message],
            updatedAt: new Date().toISOString()
          }
        }
        return chat
      })

      return {
        ...state,
        chats: updatedChats
      }
    }

    case 'DELETE_CHAT': {
      const filteredChats = state.chats.filter(chat => chat.id !== action.payload)
      let newCurrentChatId = state.currentChatId

      if (state.currentChatId === action.payload) {
        if (filteredChats.length > 0) {
          newCurrentChatId = filteredChats[0].id
        } else {
          const newChat = createNewChat()
          return {
            ...state,
            chats: [newChat],
            currentChatId: newChat.id
          }
        }
      }

      return {
        ...state,
        chats: filteredChats,
        currentChatId: newCurrentChatId
      }
    }

    case 'UPDATE_CHAT_TITLE':
      return {
        ...state,
        chats: state.chats.map(chat => 
          chat.id === action.payload.chatId 
            ? { ...chat, title: action.payload.title, updatedAt: new Date().toISOString() }
            : chat
        )
      }

    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      }

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false
      }

    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      }

    default:
      return state
  }
}