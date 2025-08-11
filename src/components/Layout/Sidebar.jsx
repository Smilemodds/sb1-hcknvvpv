import React, { useState } from 'react'
import { Plus, MessageSquare, Trash2, X } from 'lucide-react'
import { useChat } from '../../contexts/ChatContext'
import { formatDate } from '../../utils/helpers'

const Sidebar = ({ isOpen, onClose }) => {
  const { state, dispatch } = useChat()
  const [chatToDelete, setChatToDelete] = useState(null)

  const handleNewChat = () => {
    dispatch({ type: 'CREATE_CHAT' })
    onClose?.()
  }

  const handleSelectChat = (chatId) => {
    dispatch({ type: 'SET_CURRENT_CHAT', payload: chatId })
    onClose?.()
  }

  const handleDeleteChat = (e, chatId) => {
    e.stopPropagation()
    setChatToDelete(chatId)
  }

  const confirmDelete = () => {
    if (chatToDelete) {
      dispatch({ type: 'DELETE_CHAT', payload: chatToDelete })
      setChatToDelete(null)
    }
  }

  const cancelDelete = () => {
    setChatToDelete(null)
  }

  // Group chats by date
  const groupedChats = state.chats.reduce((groups, chat) => {
    const date = formatDate(chat.updatedAt)
    if (!groups[date]) {
      groups[date] = []
    }
    groups[date].push(chat)
    return groups
  }, {})

  return (
    <>
      <aside className={`sidebar glass-effect ${isOpen ? 'open' : ''} bg-white/80 dark:bg-gray-800/80`}>
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Conversations</h2>
            <button
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 lg:hidden"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          
          <button
            onClick={handleNewChat}
            className="w-full flex items-center gap-2 p-3 rounded-lg bg-primary-600 hover:bg-primary-700 text-white transition-colors hover-scale button-press"
          >
            <Plus className="w-4 h-4" />
            New Chat
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-hide p-4">
          {Object.entries(groupedChats).map(([date, chats]) => (
            <div key={date} className="mb-6">
              <h3 className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                {date}
              </h3>
              
              <div className="space-y-1">
                {chats.map((chat) => (
                  <div
                    key={chat.id}
                    className={`group flex items-center gap-2 p-3 rounded-lg cursor-pointer transition-all ${
                      chat.id === state.currentChatId
                        ? 'bg-primary-100 dark:bg-primary-900/50 border-l-4 border-primary-500'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                    onClick={() => handleSelectChat(chat.id)}
                  >
                    <MessageSquare className="w-4 h-4 flex-shrink-0 text-gray-400" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {chat.title}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {chat.messages.length} messages
                      </p>
                    </div>
                    <button
                      onClick={(e) => handleDeleteChat(e, chat.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-opacity"
                    >
                      <Trash2 className="w-3 h-3 text-red-500" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
          
          {state.chats.length === 0 && (
            <div className="text-center text-gray-500 dark:text-gray-400 py-8">
              <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No conversations yet</p>
              <p className="text-xs">Start a new chat to begin</p>
            </div>
          )}
        </div>
      </aside>

      {/* Delete confirmation modal */}
      {chatToDelete && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 className="text-lg font-semibold mb-4">Delete Conversation</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Are you sure you want to delete this conversation? This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={cancelDelete}
                className="px-4 py-2 text-sm rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 text-sm rounded-lg bg-red-600 hover:bg-red-700 text-white transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Sidebar