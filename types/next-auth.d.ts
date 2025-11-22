import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: string;
      image?: string | null;
      positionname?: string;
    } & DefaultSession["user"];
  }

  interface User {
    role?: string;
    image?: string | null;
    positionname?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    name: string;
    email: string;
    role: string;
    image?: string | null;
    apiToken?: string;
    raw?: any;
    positionname?: string;
  }
}
