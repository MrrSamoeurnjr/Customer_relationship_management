import NextAuth, { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

// Define the auth options with proper typing
export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await prisma.users.findUnique({
          where: { email: credentials.email },
        });

        if (!user || !user.password) return null;

        const isValid = await bcrypt.compare(credentials.password, user.password);
        if (!isValid) return null;

        // Return user object with necessary fields
        return {
          id: user.id.toString(),
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      // If user object exists (from authorize), add user data to token
      if (user) {
        token.id = user.id; // Use 'id' instead of 'sub' for consistency
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      // Add token data to session
      if (token) {
        session.user = {
          ...session.user,
          id: token.id as string, // Ensure id is typed as string
          role: token.role as string, // Ensure role is typed as string
        };
      }
      return session;
    },
  },
  pages: {
    signIn: '/login',
  },
};

// Export the handler
const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };