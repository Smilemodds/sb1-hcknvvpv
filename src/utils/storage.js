const STORAGE_KEY = 'chatgpt-clone-data'

export const saveChats = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (error) {
    console.error('Error saving chats:', error)
  }
}

export const loadChats = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : { chats: [], currentChatId: null }
  } catch (error) {
    console.error('Error loading chats:', error)
    return { chats: [], currentChatId: null }
  }
}

export const clearStorage = () => {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.error('Error clearing storage:', error)
  }
}