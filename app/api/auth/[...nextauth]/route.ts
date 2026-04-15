import NextAuth from "next-auth";
import DiscordProvider from "next-auth/providers/discord";
import { PrismaAdapter } from "@auth/prisma-adapter";
import prisma from "@/lib/prisma";
import type { AuthOptions } from "next-auth";

export const authOptions: AuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    DiscordProvider({
      clientId: process.env.DISCORD_CLIENT_ID ?? "",
      clientSecret: process.env.DISCORD_CLIENT_SECRET ?? "",
    }),
  ],
  callbacks: {
    async jwt({ token, user, profile }: { token: any; user?: any; profile?: any }) {
      if (profile) {
        if (profile.id) token.id = profile.id;
        if (profile.username && profile.discriminator) token.tag = `${profile.username}#${profile.discriminator}`;
      }
      if (user?.id) token.id = user.id;
      return token;
    },
    async session({ session, token }: { session: any; token: any }) {
      if (token?.id) session.user.id = token.id;
      if (token?.tag) (session.user as any).tag = token.tag;
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };