import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { Dashboardsidebar } from "@/components/Dashboardsidebar"
const Dashboardlayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <SidebarProvider>
      <Dashboardsidebar />
      <main>
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  )
}

export default Dashboardlayout
