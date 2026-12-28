import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
    title: "Paulo Oliveira | Front-End Developer",
    description: "Portfólio de Paulo Ricardo de Oliveira, desenvolvedor front-end especializado em React, TypeScript e sistemas corporativos.",
};
export default function RootLayout({ children, }: Readonly<{
    children: React.ReactNode;
}>) {
    return (<html lang="pt" data-theme="dark">
      <body>{children}</body>
    </html>);
}
