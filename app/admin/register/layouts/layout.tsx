export default function RegisterLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="bg-light-background text-light-on-background font-body antialiased">
            <main className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {children}
            </main>
        </div>
    );
}
