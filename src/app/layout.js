import { Inter,  } from "next/font/google";
import "./globals.css";
import localFont from 'next/font/local'

// const inter = Inter({ subsets: ["latin"] });
const myFont = localFont({
  src: '../../public/Ubuntu-Regular.ttf',
  display: 'swap',
})

export const metadata = {
  title: "web-server Secure Portal",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={myFont.className}>{children}</body>
    </html>
  );
}
