import BarberCards from "@/components/barberCards";
import BarberSidebar from "@/components/barberSideBar";
import Header from "@/components/header";
import Schedule from "@/components/schedule";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
// import Schedule from "@/components/schedule";



export default function Home() {
  return (
      <SidebarProvider 
      style={
                {
                  "--sidebar-width": "calc(var(--spacing) * 72)",
                  "--header-height": "calc(var(--spacing) * 12)",
                } as React.CSSProperties
            }>
              
        <BarberSidebar variant="inset" />
        <SidebarInset>
          <Header/>
          <div className="flex flex-1 flex-col">
            <div className="@container/main flex flex-1 flex-col gap-2">
              <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                <BarberCards/>
                <div className="px-4 lg:px-6">
                  <p>criação do layout para visualizar agenda semanal</p>
                  <Schedule/>
                </div>
                {/* <DataTable data={data} /> */}
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
  );
}
