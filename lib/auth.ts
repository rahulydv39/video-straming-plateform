import type  {NextAuthOptions}  from "next-auth";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { connect } from "http2";
import { connectToDatabase } from "./db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { useCallback } from "react";
import { error } from "console";

export const authOptions:NextAuthOptions = {
    providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text", placeholder: ""},
        password: { label: "Password", type: "password" }
      },
      async authorize (credentials) {
        if (!credentials?.email || !credentials?.password) {
            throw new Error("Missing email or password");
        }
    
        try {
            await connectToDatabase()
            const user = await User.findOne({email: credentials.email})

            if (!user) {
                throw new Error("No user found with the given email");
            }

            const isValid =  await bcrypt.compare
            (credentials.password, user.password)

            if (!isValid) {
                throw new Error("Invalid password");
            }
            
            return {
                id: user._id.toString(),
                email: user.email,
                username: user.username,
            };

        }
            catch (error) {
                
                console.error("Authorize error:", error);  
                throw new Error("Error during authorization");
            }
        },


        
    
        }),
    GithubProvider({
        clientId: process.env.GITHUB_ID!,
        clientSecret: process.env.GITHUB_SECRET!,
    }),
    GoogleProvider({
        clientId: process.env.GOOGLE_ID!,
        clientSecret: process.env.GOOGLE_SECRET!,
    }),

     
  ],

  callbacks: {
    async jwt ({token, user}) {
        if (user) {
            token.id = user.id
        }
        return token;
    },
    async session ({session, token}) {
        if (session.user) {
            session.user.id = token.id as string;
        }
        return session;
    }
},

pages: {
    signIn: "/login",
    error: "/login",
},

session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
},

secret: process.env.NEXTAUTH_SECRET,

};