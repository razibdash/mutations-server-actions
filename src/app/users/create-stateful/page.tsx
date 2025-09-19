"use client";
import SubmitButton from '@/components/SubmitButton';
import { createUserWithState } from '@/lib/actions/user.actions';

import React, { useActionState, useRef } from 'react'

const initialState = {
    message: '',
    success: false,
}

const CreateUserWithStatePage = () => {
    const formRef = useRef<HTMLFormElement>(null)

    const [state, formAction, isPending] = useActionState(createUserWithState, initialState);

    if(state.success) {
        formRef.current?.reset();
    }


  return (
    <div className='flex flex-col items-center justify-center h-screen'>
        <div className='bg-white text-black p-8 rounded-md shadow-md max-w-md w-full'>
            <h1 className='text-2xl font-bold mb-4'>Create New User</h1>
            <form ref={formRef} action={formAction}>
                <input 
                type="text" 
                name="name" 
                placeholder='Enter name' 
                required
                className='w-full p-2 mb-4 border border-gray-300 rounded-md '
                />
                <input 
                type="email" 
                name="email" 
                placeholder='Enter email address' 
                required
                className='w-full p-2 mb-4 border border-gray-300 rounded-md '
                />

               <SubmitButton/>

                {
                    state.message && (
                        <p className={`${state.success ? 'text-green-500' : 'text-red-500'} mt-3`}>{state.message}</p>
                    )
                }

            </form>
        </div>
    </div>
  )
}

export default CreateUserWithStatePage