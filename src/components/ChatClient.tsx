"use client"

import { sendMessage } from '@/lib/actions/message.action'
import { Message } from '@/lib/types'
import React, { startTransition, useOptimistic, useRef } from 'react'



interface ChatClientProps {
    initialMessages:Message[]  
}

const ChatClient = ({initialMessages}: ChatClientProps) => {
    const formRef = useRef<HTMLFormElement>(null)

    const [optimisticMessages, addOptimisticMessage] = useOptimistic(initialMessages, (state, newMessage: string) => [
       
        {
            text: newMessage, author: "User", sending: true
        },
        ...state
    ]);

    const formAction = (formData: FormData) => {
        const message = formData.get('message') as string;
        if (!message) return;

        addOptimisticMessage(message);
        formRef.current?.reset();

        startTransition(() => {
            sendMessage(formData)
        })


    }


  return (
    <>
        <form ref={formRef} action={formAction} className='mb-4 flex gap-2'>
            <input type="text" name="message" placeholder='Type a message' className='border px-2 py-1 flex-1' />
            <button type='submit' className='bg-blue-600 text-white px-4 py-1 rounded cursor-pointer hover:bg-blue-700'>Send</button>
        </form>

        <div className='space-y-2'>
            {
                optimisticMessages.map((msg, index) => (
                    <div key={index} className='p-2 border rounded'>
                        <p className='font-semibold'>{msg.author}</p>
                        <div>{msg.text} {msg.sending && <small>(Sending...)</small>}</div>
                    </div>
                ))
            }
        </div>
    </>
  )
}

export default ChatClient