import { createAuthClient } from "better-auth/react"
export const authClient = createAuthClient({
    /** The base URL of the server (optional if you're using the same domain) */
    baseURL: process.env.BETTER_AUTH_URL,



    // 🎯 Better-Auth-কে ফ্রন্টএন্ড সেশনে 'role' ফিল্ডটি পাস করতে বাধ্য করার জন্য এই অংশটি লাগবে
  session: {
    customFields: {
      user: ["role"]
    }
  }
});




export const {signIn,signUp,useSession}=authClient;