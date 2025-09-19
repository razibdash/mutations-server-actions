import ChatClient from '@/components/ChatClient';
import { dbConnect } from '@/lib/db'
import Message from '@/lib/models/Message';
import React from 'react'

const getMessages = async () => {
  await dbConnect();
  const data = await Message.find({}).sort({createdAt: -1}).lean();
  return JSON.parse(JSON.stringify(data))
}

const ChatPage = async () => {
  const messages = await getMessages();
console.log(messages)
  return (
    <div className='max-w-xl mx-auto p-4 mt-10'>
      <h1 className='text-2xl font-bold mb-4'>Chat Room</h1>
      <ChatClient initialMessages={messages}/>
    </div>
  )
}

export default ChatPage