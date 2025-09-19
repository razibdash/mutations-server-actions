"use client"

import React, { useActionState } from 'react'
import SubmitButton from './SubmitButton'
import { updateUser } from '@/lib/actions';

interface EditFormProps {
    user: {
        _id: string;
        name: string;
        email: string;
        _v: number;
    }
}

const initialState = {
    message: '',
    success: false,
}

const EditForm = ({user}: EditFormProps) => {

    const updateUserWithId = updateUser.bind(null, user._id.toString())
    const [state, formAction] = useActionState(updateUserWithId, initialState);
  return (
    <form  action={formAction}>
                <input 
                type="text" 
                name="name" 
                placeholder='Enter name' 
                defaultValue={user.name}
                required
                className='w-full p-2 mb-4 border border-gray-300 rounded-md '
                />
                <input 
                type="email" 
                name="email" 
                placeholder='Enter email address' 
                required
                defaultValue={user.email}
                className='w-full p-2 mb-4 border border-gray-300 rounded-md '
                />

               <SubmitButton/>

               {
                    state.message && (
                        <p className={`${state.success ? 'text-green-500' : 'text-red-500'} mt-3`}>{state.message}</p>
                    )
                }
            </form>
  )
}

export default EditForm