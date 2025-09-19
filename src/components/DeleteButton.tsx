"use client"
import React from 'react'
import { useFormStatus } from 'react-dom'

const DeleteButton = () => {
    const {pending} = useFormStatus()
  return (
    <button type='submit' disabled={pending} className='bg-blue-500 text-white px-2 hover:bg-blue-600 cursor-pointer rounded-md'>
        {pending ? 'Deleting...' : 'Delete'}
    </button>
  )
}

export default DeleteButton