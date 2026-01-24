import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Loader from "./Loader";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-transparent overflow-x-hidden w-full relative">
      <Loader />
      <Header />
      <main className="w-full">{children}</main>
      <Footer />
    </div>
  );
}
