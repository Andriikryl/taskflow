import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "./providers";
import { JetBrains_Mono } from "next/font/google";
import { cn } from "@/lib/utils";
import { dehydrate, QueryClient } from "@tanstack/react-query";
import { authKeys } from "@/features/auth/hooks/use-current-user";
import type { User } from "@/features/auth/api/auth-api";
import { ApiError } from "@/lib/api";
import { serverFetch } from "@/lib/server-api";

const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "TaskFlow",
  description: "Project and task management platform",
};

async function getUserOrNull() {
  try {
    return await serverFetch<User>("/auth/me");
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null;
    throw error;
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const queryClient = new QueryClient();

  await queryClient
    .query({
      queryKey: authKeys.me,
      queryFn: getUserOrNull,
    })
    .catch(() => { });
  return (
    <html lang="en" className={cn("font-mono", jetbrainsMono.variable)}>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Providers dehydratedState={dehydrate(queryClient)}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
