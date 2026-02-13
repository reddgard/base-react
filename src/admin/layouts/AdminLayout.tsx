import { cn } from "@/lib/utils";
import { useState } from "react";
import { motion } from "framer-motion";
import { SiteHeader } from "../components/SiteHeader";
import { Outlet } from "react-router";

import { sidebarItems } from "../components/site-side-bar/sidebar.data";
import { SidebarProvider } from "../components/site-side-bar/context/SiteSideBarProvider";
import { SiteSideBarDesktop } from "../components/site-side-bar/SiteSideBarDesktop";
import { SiteSideBarMobile } from "../components/site-side-bar/SiteSideBarMobile";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sidebarContextValue = {
    sidebarOpen,
    mobileMenuOpen,
    setMobileMenuOpen,
    sidebarItems,
  };
  // const { sidebarOpen } = useSideBarStore();
  return (
    <SidebarProvider value={sidebarContextValue}>
      <div className="relative min-h-screen overflow-hidden bg-background">
        {/* Animated gradient background */}
        <motion.div
          className="absolute inset-0 -z-10 opacity-20"
          animate={{
            background: [
              "radial-gradient(circle at 50% 50%, rgba(120, 41, 190, 0.5) 0%, rgba(53, 71, 125, 0.5) 50%, rgba(0, 0, 0, 0) 100%)",
              "radial-gradient(circle at 30% 70%, rgba(233, 30, 99, 0.5) 0%, rgba(81, 45, 168, 0.5) 50%, rgba(0, 0, 0, 0) 100%)",
              "radial-gradient(circle at 70% 30%, rgba(76, 175, 80, 0.5) 0%, rgba(32, 119, 188, 0.5) 50%, rgba(0, 0, 0, 0) 100%)",
              "radial-gradient(circle at 50% 50%, rgba(120, 41, 190, 0.5) 0%, rgba(53, 71, 125, 0.5) 50%, rgba(0, 0, 0, 0) 100%)",
            ],
          }}
          transition={{
            duration: 30,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        {/* Sidebar - Mobile */}
        <SiteSideBarMobile />
        {/* Sidebar - Desktop */}
        <SiteSideBarDesktop />
        {/* Main Content */}
        <div
          className={cn(
            "min-h-screen transition-all duration-300 ease-in-out",
            sidebarOpen ? "md:pl-64" : "md:pl-0",
          )}
        >
          <SiteHeader
            sidebarOpen={sidebarOpen}
            setMobileMenuOpen={setMobileMenuOpen}
            setSidebarOpen={setSidebarOpen}
          />
          <Outlet />
        </div>
      </div>
    </SidebarProvider>
  );
};

export default AdminLayout;
