import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "ChatUCN",
  description: "Chat para estudiantes UCN",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: 'rgb(var(--bg-secondary))',
                color: 'rgb(var(--text-primary))',
                border: '1px solid rgb(var(--border-color))',
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
