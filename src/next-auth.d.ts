// import NextAuth, { DefaultSession } from "next-auth"
// import { JWT } from "next-auth/jwt"
// // Extend default Session type
// declare module "next-auth" {
//   interface Session {
//     user: {
//       id: string
//       role: string
//       email: string
//     } & DefaultSession["user"]
//   }
// }

// // Extend default JWT type
// declare module "next-auth/jwt" {
//   interface JWT {
//     sub: string
//     role: string
//   }
// }
import NextAuth, { DefaultSession } from "next-auth"
import { JWT } from "next-auth/jwt"

// Extend the built-in types
declare module "next-auth" {
  interface Session {
    user: {
      id: string
      role: string
      email: string
    } & DefaultSession["user"]
  }

  interface User {
    id: string
    email: string
    role: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string
    role: string
  }
}
