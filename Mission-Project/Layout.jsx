import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Droplets, 
  LayoutDashboard, 
  Radio, 
  TrendingUp, 
  FileText, 
  AlertTriangle,
  Menu,
  X
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

const navigationItems = [
  {
    title: "Dashboard",
    url: createPageUrl("Dashboard"),
    icon: LayoutDashboard,
    description: "Overview & Map"
  },
  {
    title: "Stations",
    url: createPageUrl("Stations"),
    icon: Radio,
    description: "DWLR Monitoring"
  },
  {
    title: "Analytics",
    url: createPageUrl("Analytics"),
    icon: TrendingUp,
    description: "Trends & ML Predictions"
  },
  {
    title: "Reports",
    url: createPageUrl("Reports"),
    icon: FileText,
    description: "Data Export & Insights"
  },
  {
    title: "Alerts",
    url: createPageUrl("Alerts"),
    icon: AlertTriangle,
    description: "Real-time Notifications"
  }
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      <SidebarProvider>
        <div className="flex w-full min-h-screen">
          <Sidebar className="border-r border-blue-100 bg-white/80 backdrop-blur-sm">
            <SidebarHeader className="border-b border-blue-100 p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Droplets className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900 text-lg">AquaMonitor</h2>
                  <p className="text-xs text-gray-500 font-medium">Groundwater Intelligence</p>
                </div>
              </div>
            </SidebarHeader>
            
            <SidebarContent className="p-3">
              <SidebarGroup>
                <SidebarGroupLabel className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-2">
                  Navigation
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {navigationItems.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton 
                          asChild 
                          className={`hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 rounded-xl mb-1 group ${
                            location.pathname === item.url ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-500' : ''
                          }`}
                        >
                          <Link to={item.url} className="flex items-center gap-3 px-3 py-3">
                            <item.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            <div className="flex flex-col">
                              <span className="font-semibold text-sm">{item.title}</span>
                              <span className="text-xs text-gray-500">{item.description}</span>
                            </div>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>

              <SidebarGroup className="mt-6">
                <SidebarGroupLabel className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-2">
                  System Status
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <div className="px-3 py-2 space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-gray-600">System Online</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Radio className="w-4 h-4 text-blue-500" />
                      <span className="text-gray-600">5,260 Stations</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <AlertTriangle className="w-4 h-4 text-yellow-500" />
                      <span className="text-gray-600">12 Active Alerts</span>
                    </div>
                  </div>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>

            <SidebarFooter className="border-t border-blue-100 p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">A</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm truncate">Admin User</p>
                  <p className="text-xs text-gray-500 truncate">Central Groundwater Board</p>
                </div>
              </div>
            </SidebarFooter>
          </Sidebar>

          <main className="flex-1 flex flex-col">
            {/* Mobile Header */}
            <header className="bg-white/90 backdrop-blur-sm border-b border-blue-100 px-4 py-3 md:hidden sticky top-0 z-40">
              <div className="flex items-center justify-between">
                <SidebarTrigger className="hover:bg-blue-50 p-2 rounded-lg transition-colors duration-200" />
                <div className="flex items-center gap-2">
                  <Droplets className="w-6 h-6 text-blue-600" />
                  <h1 className="text-lg font-bold text-gray-900">AquaMonitor</h1>
                </div>
                <div className="w-8"></div>
              </div>
            </header>

            {/* Main Content */}
            <div className="flex-1 overflow-auto">
              {children}
            </div>
          </main>
        </div>
      </SidebarProvider>
    </div>
  );
}