"use client"

import React from 'react'
import { useFormStatus } from 'react-dom'

const SubmitButton = () => {
    const {pending} = useFormStatus()
  return (
    <button type='submit' disabled={pending} className='bg-blue-500 text-white p-2 w-full hover:bg-blue-600 cursor-pointer rounded-md'>
        {pending ? 'Submitting...' : 'Submit'}
    </button>
  )
}

export default SubmitButton