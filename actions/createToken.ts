'use server'

import { serverClient } from "@/lib/streamServer"

export async function createToken(userId: string){
    console.log("Creating token for user", userId)
    const token = serverClient.createToken(userId);
    
    return token;
}