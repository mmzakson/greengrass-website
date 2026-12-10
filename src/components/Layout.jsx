import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import ScrollManager from "./ScrollManager";
import WhatsAppButton from "./WhatsAppButton";

export default function Layout() {
  return (
    <>
      <ScrollManager />
      <Header />
      <main className="w-full pt-[7.25rem] bg-surface min-h-[calc(100vh-20rem)]">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
