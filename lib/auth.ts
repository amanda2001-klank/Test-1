import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email", placeholder: "student@test.com" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials: any) {
                // MOCK AUTH for development since DB is offline
                const { email, password } = credentials ?? {};

                if (password === "password") {
                    if (email?.includes("student")) {
                        return { id: "1", name: "Alice Student", email: "student@test.com", role: "STUDENT" };
                    }
                    if (email?.includes("supervisor")) {
                        return { id: "2", name: "Dr. Bob Supervisor", email: "supervisor@test.com", role: "SUPERVISOR" };
                    }
                    if (email?.includes("admin")) {
                        return { id: "3", name: "Admin Coordinator", email: "admin@test.com", role: "ADMIN" };
                    }
                    if (email?.includes("panel")) {
                        return { id: "4", name: "Dr. Grading Panel", email: "panel@test.com", role: "PANEL_MEMBER" };
                    }
                }
                return null;
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }: any) {
            if (user) {
                token.role = user.role;
            }
            return token;
        },
        async session({ session, token }: any) {
            if (session?.user) {
                session.user.role = token.role;
            }
            return session;
        }
    },
    pages: {
        signIn: '/auth/login',
    }
};
