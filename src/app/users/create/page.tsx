"use client";

import SubmitButton from '@/components/SubmitButton';
import { createUser } from '@/lib/actions/user.actions';

import React, { useRef } from 'react'

const CreateUserPage = () => {
    const formRef = useRef<HTMLFormElement>(null)


    const handleSubmit = async (formData: FormData) => {

        const result = await createUser(formData);
        console.log("User created successfully", result);

        if(result.success) {
            alert(result.message);
            formRef.current?.reset()
        } else {
            alert(result.message);
        }   
    }
  return (
    <div className='flex flex-col items-center justify-center h-screen'>
        <div className='bg-white text-black p-8 rounded-md shadow-md max-w-md w-full'>
            <h1 className='text-2xl font-bold mb-4'>Create New User</h1>
            <form ref={formRef} action={handleSubmit}>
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
            </form>
        </div>
    </div>
  )
}

export default CreateUserPage