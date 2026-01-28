import { auth } from "@/lib/auth";
import { Sidebar } from "@/components/shared/Sidebar";
import "./globals.css";
import { Inter } from "next/font/google";
import "@uploadthing/react/styles.css";

// 1. Add these two imports
import { NextSSRPlugin } from "@uploadthing/react/next-ssr-plugin";
import { extractRouterConfig } from "uploadthing/server";
import { ourFileRouter } from "@/app/api/uploadthing/core"; // Adjust path if needed

const inter = Inter({ subsets: ["latin"] });

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {/* 2. Add the SSR Plugin here */}
        <NextSSRPlugin routerConfig={extractRouterConfig(ourFileRouter)} />
        
        {session ? (
          <div className="flex h-screen w-full overflow-hidden bg-white">
            <Sidebar />
            <main className="flex-1 relative overflow-y-auto z-10">
              {children}
            </main>
          </div>
        ) : (
          <div className="min-h-screen bg-white">
            {children}
          </div>
        )}
      </body>
    </html>
  );
}