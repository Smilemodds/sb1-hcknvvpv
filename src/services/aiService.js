import { generateId } from '../utils/helpers'

// Simulated AI responses for demonstration
const AI_RESPONSES = [
  "I'm a simulated AI assistant built for demonstration purposes. I can help you with various tasks like answering questions, writing code, or having conversations!",
  "That's an interesting question! While I'm just a demo version, in a real implementation, I'd be connected to a powerful language model to provide helpful responses.",
  "I'm designed to be conversational and helpful. Feel free to ask me anything - though keep in mind this is just a demo interface!",
  "Thanks for trying out this ChatGPT-like interface! The real magic would happen when connected to an actual AI service.",
  "I appreciate your patience with this demo. In a production version, I'd have access to vast knowledge and could help with complex tasks.",
  "This interface showcases modern web development patterns with React, context management, and responsive design. What would you like to know more about?"
]

const getRandomResponse = () => {
  return AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)]
}

const simulateTypingDelay = () => {
  return new Promise(resolve => {
    const delay = Math.random() * 2000 + 1000 // 1-3 seconds
    setTimeout(resolve, delay)
  })
}

export const sendMessage = async (message) => {
  try {
    // Simulate API delay
    await simulateTypingDelay()
    
    // In a real implementation, you would make an API call here
    // const response = await fetch('/api/chat', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ message })
    // })
    
    const aiResponse = {
      id: generateId(),
      content: getRandomResponse(),
      role: 'assistant',
      timestamp: new Date().toISOString()
    }
    
    return aiResponse
  } catch (error) {
    console.error('Error sending message:', error)
    throw new Error('Failed to get AI response')
  }
}

// Code highlighting simulation
export const highlightCode = (code) => {
  // In a real app, you'd use a library like Prism.js or highlight.js
  return code
}

// Message formatting
export const formatMessage = (content) => {
  // Basic markdown-like formatting
  return content
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code class="bg-gray-100 dark:bg-gray-700 px-1 rounded">$1</code>')
}