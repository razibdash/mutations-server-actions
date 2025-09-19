import DeleteButton from '@/components/DeleteButton';
import { deleteUser } from '@/lib/actions';
import { dbConnect } from '@/lib/db';
import User from '@/lib/models/User';
import Link from 'next/link';
import React from 'react'

const getUsers = async () => {
    await dbConnect();
    const users = await User.find({}).lean();
    return JSON.parse(JSON.stringify(users));
}

const UsersPage = async () => {
    const users = await getUsers();
    // console.log(users)

  return (
    <div className='p-6'>
        <h1 className='mb-4'>All Users</h1>
        <ul className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
            {
                users.map((user: { _id: string; name: string; email: string }) => (
                    <li key={user._id} className='p-4 bg-gray-900 text-white mb-2 rounded-md'>
                        <p>Name: {user.name}</p>
                        <p>Email: {user.email}</p>
                        <div className='mt-2 flex space-x-4'>
                            <Link href={`/users/${user._id}/edit`}>Edit</Link>
                            <form action={deleteUser.bind(null, user._id.toString())}>
                                <DeleteButton/>
                            </form>
                        </div>
                    </li>
                ))
            }
        </ul>
    </div>
  )
}

export default UsersPage