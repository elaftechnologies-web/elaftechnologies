import "../styles/index.scss";
import type { Metadata } from "next";
import ThemeProvider from "@/common/ThemeProvider";

export const metadata: Metadata = {
  title: "Elaf Technologies — Software Engineering & Digital Product Agency",
  description:
    "Elaf Technologies is a software engineering agency crafting custom web platforms, mobile applications, and cloud systems.",
  keywords: [
    "Elaf Technologies",
    "Software Agency",
    "Web Development",
    "Mobile App Development",
    "Software Portfolio",
  ],
  icons: {
    icon: "/assets/img/core-img/elaf-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="five">
      <head>



        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
        />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider />
        {children}
      </body>
    </html>
  );
}
