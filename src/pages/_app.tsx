import type { AppProps } from "next/app";
import localFont from "next/font/local";
import "@/styles/globals.css";
const clash = localFont({ src: "../../public/fonts/ClashGrotesk-Variable.woff2", display: "swap", variable: "--font-display", weight: "200 700" });
export default function App({ Component, pageProps }: AppProps) {
  return <div className={clash.variable}><Component {...pageProps} /></div>;
}
