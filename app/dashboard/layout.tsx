import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { Dashboardsidebar } from "@/components/Dashboardsidebar"
import { Toaster } from "@/components/ui/toast"
const Dashboardlayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <SidebarProvider>
      <Dashboardsidebar />
      <main className="min-w-0 flex-1">
        <SidebarTrigger />
        {children}
      </main>
      <Toaster></Toaster>
    </SidebarProvider>
  )
}

export default Dashboardlayout
