"use server";

import { revalidatePath } from "next/cache";
import { dbConnect } from "../db";
import User from "../models/User"
import { redirect } from "next/navigation";


export const createUser = async (formData: FormData) => {

        await dbConnect();
        await new Promise(resolve => setTimeout(resolve, 1000)); 

        const name = formData.get("name") as string;
        const email = formData.get("email") as string;
        try {
            const newUser =  new User({name, email});
            await newUser.save();
            return {success: true, message: "User created successfully", user: JSON.parse(JSON.stringify(newUser))};
        } catch (error) {
            console.error("Error creating user:", error);
            return {success: false, message: "Error creating user", error: error instanceof Error ? error.message : "Unknown error"};
        }
}

interface UserFormState {
    message: string;
    success: boolean;
}

export const createUserWithState = async (prevState: UserFormState , formData: FormData) => {
    await dbConnect();
    await new Promise(resolve => setTimeout(resolve, 1000)); 

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;

    if(!name || !email) {
        return { success: false, message: "Name and email are required" };
    }
    try {
        const newUser = new User({name, email});
        await newUser.save();
        return{
            success: true,
            message: "User created successfully",
            user: JSON.parse(JSON.stringify(newUser)),
        }
    } catch (error) {
        console.error("Error creating user:", error);
        return {
            success: false,
            message: "Error creating user",
            error: error instanceof Error ? error.message : "Unknown error",
        }
    }



}


// update user

export const updateUser = async ( id: string, prevState: UserFormState, formData: FormData ) => {
    await dbConnect();

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;

    if(!name || !email) {
        return { success: false, message: "Name and email are required" };
    }

    try {
        const updatedUser = await User.findByIdAndUpdate(id, {name, email}, {new: true, runValidators: true} )

        if (!updatedUser) {
            return { success: false, message: "User not found" };
        }

        revalidatePath(`/users/${id}`);
        revalidatePath('/users');

        return {
            success: true,
            message: "User updated successfully",
            user: JSON.parse(JSON.stringify(updatedUser)),
        }

    } catch (error: any) {
        console.error("Error updating user:", error);
        if(error.code === 11000) {
            return {
                success: false,
                message: "User Email already exists",
                error: error instanceof Error ? error.message : "Unknown error",
            }
        }
        return {
            success: false,
            message: "Error updating user",
            error: error instanceof Error ? error.message : "Unknown error",
        }
    }
}


// delete user
export const deleteUser = async (id: string): Promise<void> => {
    await dbConnect();

    try {
        const deletedUser = await User.findByIdAndDelete(id);

        if(!deletedUser) {
            throw new Error("User not found");
        }

        revalidatePath("/users");
        redirect("/users")

    } catch (error) {
        console.error("Error deleting user:", error);
        throw new Error(error instanceof Error ? error.message : "Error deleting user");
    }
}

