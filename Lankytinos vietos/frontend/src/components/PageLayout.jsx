function PageLayout({ title, subtitle, children }) {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8">
        <header className="grid gap-2">
          <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
          {subtitle && <p className="max-w-2xl text-slate-600">{subtitle}</p>}
        </header>

        {children}
      </div>
    </main>
  )
}

export default PageLayout
