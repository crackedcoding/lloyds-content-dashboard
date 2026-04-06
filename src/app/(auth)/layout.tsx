export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      <div className="flex flex-col justify-center px-8 sm:px-16 md:px-24 bg-white">
        {children}
      </div>
      <div className="hidden md:flex flex-col justify-center items-center bg-slate-900 p-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-slate-900 to-slate-900"></div>
        <div className="max-w-md z-10 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Streamline Your Content Pipeline</h2>
          <p className="text-slate-400 text-lg">Manage orders, track progress, and collaborate seamlessly in one beautiful workspace.</p>
        </div>
      </div>
    </div>
  )
}
