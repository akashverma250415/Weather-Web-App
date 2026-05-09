import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Sidebar } from "@/components/layout/sidebar";
import { Navbar } from "@/components/layout/navbar";
import { DynamicBackground } from "@/components/layout/dynamic-background";
import { AIAssistant } from "@/components/weather/ai-assistant";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AtmosAI | Weather Intelligence Platform",
  description: "Advanced weather analytics and forecasting dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex bg-background text-foreground overflow-hidden">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider delayDuration={0}>
            <DynamicBackground />
            <div className="flex h-screen w-full overflow-hidden relative z-0">
              <Sidebar />
              <div className="flex flex-col flex-1 w-full overflow-hidden">
                <Navbar />
                <main className="flex-1 overflow-y-auto overflow-x-hidden p-6 md:p-8 lg:p-10">
                  <div className="mx-auto max-w-7xl w-full">
                    {children}
                  </div>
                </main>
              </div>
            </div>
            <AIAssistant />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
