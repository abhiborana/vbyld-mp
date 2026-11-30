import Toaster from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import LocaleProvider from "@/providers/localeProvider";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "VBYLD 2027 | MP State Championship",
  description:
    "Viksit Bharat Young Leaders Dialogue — Madhya Pradesh State Championship Round. Event info, selected district teams, resources, and support.",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html
    lang="en"
    className={cn(poppins.variable, "h-full font-sans antialiased")}
    suppressHydrationWarning
  >
    <body className="flex min-h-full flex-col bg-[#fafafa] font-sans text-[#1f2937]">
      <TooltipProvider>
        <LocaleProvider>{children}</LocaleProvider>
      </TooltipProvider>
      <Toaster />
      <Analytics />
    </body>
  </html>
);

export default RootLayout;
