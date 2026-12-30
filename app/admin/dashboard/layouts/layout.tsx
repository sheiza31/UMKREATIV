import AsideBar from "../components/AsideBar";
import Header from "../components/Header";
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <html lang="en">
                <body className="bg-light-surface-container-low text-light-on-background font-body antialiased">
                    <div className="min-h-[1024px] w-full flex flex-col lg:flex-row" data-stitch-vh="min-h-[1024px]===min-h-screen">
                        <AsideBar />
                        <div className="flex-1 flex flex-col min-w-0">
                            <Header />
                            <main className="p-gutter-xl flex flex-col gap-gutter-xl max-w-7xl w-full">
                                {children}
                            </main>
                        </div>
                    </div>
                </body>
            </html>

        </>
    );
}