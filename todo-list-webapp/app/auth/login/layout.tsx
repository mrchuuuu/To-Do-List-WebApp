

export default function LoginLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="">
            <nav className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
            <h1 className="text-lg font-semibold">Next.js + Supabase Starter Kit</h1>
          </nav>
            {children}
        </div>
    );}