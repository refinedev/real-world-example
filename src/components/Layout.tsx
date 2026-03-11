import { LayoutProps } from "@refinedev/core";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import { Header, Footer } from "../components";
import { BottomNav } from "./BottomNav";
import { AnimatedPage } from "./AnimatedPage";

export const Layout: React.FC<LayoutProps> = () => {
  const location = useLocation();

  return (
    <div className="app-container">
      <Header />
      <main className="main-content" style={{ position: "relative" }}>
        <AnimatePresence mode="wait">
          <AnimatedPage key={location.pathname}>
            <Outlet />
          </AnimatedPage>
        </AnimatePresence>
      </main>
      <BottomNav />
      <Footer />
    </div>
  );
};
