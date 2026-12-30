export default function RegisterLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <html lang="en">
                <body className="bg-light-background text-light-on-background font-body antialiased">
                    <main className="min-h-[1024px] w-full grid grid-cols-1 lg:grid-cols-12 items-stretch" data-stitch-vh="min-h-[1024px]===min-h-screen">
                        {children}
                    </main>
                </body>
            </html>

        </>
    );
}