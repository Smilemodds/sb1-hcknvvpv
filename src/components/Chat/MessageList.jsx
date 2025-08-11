import React from 'react'
import Message from './Message'

const MessageList = ({ messages }) => {
  return (
    <div className="space-y-6 p-6">
      {messages.map((message, index) => (
        <Message 
          key={message.id || index}
          message={message}
          isLast={index === messages.length - 1}
        />
      ))}
    </div>
  )
}

export default MessageList