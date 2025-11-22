import "@/styles/globals.css";
import {Metadata, Viewport} from "next";
import {cn} from "@heroui/theme";
import MuiXLicense from '@/components/MuiXLicense';

import {Providers} from "@/components/ui/providers";
import {siteConfig} from "@/config/site";
import {fontSans} from "@/config/fonts";
import MainLayout from "@/components/ui/main-layout";
export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: [
    {media: "(prefers-color-scheme: light)", color: "white"},
    {media: "(prefers-color-scheme: dark)", color: "black"},
  ],
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html suppressHydrationWarning lang="en">
      <head />
      <body className={cn("min-h-screen bg-background font-sans antialiased", fontSans.variable)}>
        <Providers themeProps={{attribute: "class", defaultTheme: "dark"}}>
          <MainLayout>{children}</MainLayout>

        </Providers>
        <MuiXLicense />
      </body>
    </html>
  );
}
