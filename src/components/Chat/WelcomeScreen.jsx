import React from 'react'
import { MessageSquare, Lightbulb, Code, HelpCircle } from 'lucide-react'
import { useChat } from '../../contexts/ChatContext'
import { generateId } from '../../utils/helpers'

const EXAMPLE_PROMPTS = [
  {
    icon: <Code className="w-4 h-4" />,
    title: "Write a function",
    prompt: "Write a JavaScript function that calculates the factorial of a number"
  },
  {
    icon: <Lightbulb className="w-4 h-4" />,
    title: "Explain a concept",
    prompt: "Explain how machine learning works in simple terms"
  },
  {
    icon: <HelpCircle className="w-4 h-4" />,
    title: "Get help",
    prompt: "How can I improve my productivity while working from home?"
  }
]

const WelcomeScreen = () => {
  const { state, dispatch } = useChat()

  const handleExampleClick = (prompt) => {
    if (!state.currentChatId) return

    const userMessage = {
      id: generateId(),
      content: prompt,
      role: 'user',
      timestamp: new Date().toISOString()
    }

    dispatch({
      type: 'ADD_MESSAGE',
      payload: {
        chatId: state.currentChatId,
        message: userMessage
      }
    })
  }

  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="max-w-2xl mx-auto text-center">
        {/* Logo/Icon */}
        <div className="mb-8">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mb-4">
            <MessageSquare className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
            ChatGPT Clone
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Your AI assistant for questions, creative tasks, and more
          </p>
        </div>

        {/* Example prompts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {EXAMPLE_PROMPTS.map((example, index) => (
            <button
              key={index}
              onClick={() => handleExampleClick(example.prompt)}
              className="glass-effect p-4 rounded-xl text-left hover:scale-105 transition-all duration-200 hover:shadow-lg group"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 rounded-lg bg-primary-100 dark:bg-primary-900/50 text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform">
                  {example.icon}
                </div>
                <span className="font-medium text-sm">{example.title}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                "{example.prompt}"
              </p>
            </button>
          ))}
        </div>

        {/* Getting started tips */}
        <div className="glass-effect p-6 rounded-xl">
          <h3 className="font-semibold mb-3 text-left">Tips for better conversations:</h3>
          <ul className="text-left space-y-2 text-sm text-gray-600 dark:text-gray-300">
            <li className="flex items-start gap-2">
              <span className="text-primary-500 mt-1">•</span>
              Be specific about what you want to know or accomplish
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-500 mt-1">•</span>
              Ask follow-up questions to dive deeper into topics
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-500 mt-1">•</span>
              Request examples or step-by-step explanations when helpful
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default WelcomeScreen