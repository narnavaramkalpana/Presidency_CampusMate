import { Outlet } from 'react-router-dom'
import { Suspense } from 'react'
import { ErrorBoundary } from '@/components/ErrorBoundary'

export default function Layout() {
  return (
    <ErrorBoundary>
      <div className="flex flex-col min-h-screen">
        <header className="sticky top-0 z-40">
          <div className="bg-white dark:bg-slate-900/98 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-xs transition-colors duration-200">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">
                {/* Logo */}
                <button
                  onClick={() => window.location.hash = 'home'}
                  className="flex items-center text-left focus:outline-none group flex-shrink-0 cursor-pointer"
                  title="Presidency University Bengaluru - Home"
                >
                  <img
                    src="/assets/presidency_official_logo.png"
                    alt="Presidency University Logo"
                    className="h-10 sm:h-12"
                    loading="eager"
                  />
                </button>

                {/* Desktop Navigation */}
                <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1">
                  <button
                    onClick={() => window.location.hash = 'home'}
                    className="h-9 px-3 2xl:px-3.5 rounded-lg text-[12px] 2xl:text-[13px] font-semibold transition-all inline-flex items-center justify-center whitespace-nowrap cursor-pointer"
                    title="Home"
                  >
                    Home
                  </button>
                  <button
                    onClick={() => window.location.hash = 'about'}
                    className="h-9 px-3 2xl:px-3.5 rounded-lg text-[12px] 2xl:text-[13px] font-semibold transition-all inline-flex items-center justify-center whitespace-nowrap cursor-pointer"
                    title="About"
                  >
                    About
                  </button>
                  <button
                    onClick={() => window.location.hash = 'courses'}
                    className="h-9 px-3 2xl:px-3.5 rounded-lg text-[12px] 2xl:text-[13px] font-semibold transition-all inline-flex items-center justify-center whitespace-nowrap cursor-pointer"
                    title="Courses"
                  >
                    Courses
                  </button>
                  <button
                    onClick={() => window.location.hash = 'admissions'}
                    className="h-9 px-3 2xl:px-3.5 rounded-lg text-[12px] 2xl:text-[13px] font-semibold transition-all inline-flex items-center justify-center whitespace-nowrap cursor-pointer"
                    title="Admissions"
                  >
                    Admissions
                  </button>
                  <button
                    onClick={() => window.location.hash = 'fees'}
                    className="h-9 px-3 2xl:px-3.5 rounded-lg text-[12px] 2xl:text-[13px] font-semibold transition-all inline-flex items-center justify-center whitespace-nowrap cursor-pointer"
                    title="Fees"
                  >
                    Fees
                  </button>
                  <button
                    onClick={() => window.location.hash = 'placements'}
                    className="h-9 px-3 2xl:px-3.5 rounded-lg text-[12px] 2xl:text-[13px] font-semibold transition-all inline-flex items-center justify-center whitespace-nowrap cursor-pointer"
                    title="Placements"
                  >
                    Placements
                  </button>
                  <button
                    onClick={() => window.location.hash = 'facilities'}
                    className="h-9 px-3 2xl:px-3.5 rounded-lg text-[12px] 2xl:text-[13px] font-semibold transition-all inline-flex items-center justify-center whitespace-nowrap cursor-pointer"
                    title="Facilities"
                  >
                    Facilities
                  </button>
                  <button
                    onClick={() => window.location.hash = 'contact'}
                    className="h-9 px-3 2xl:px-3.5 rounded-lg text-[12px] 2xl:text-[13px] font-semibold transition-all inline-flex items-center justify-center whitespace-nowrap cursor-pointer"
                    title="Contact"
                  >
                    Contact
                  </button>
                </nav>

                {/* Mobile Hamburger */}
                <button
                  onClick={() => window.location.hash = 'home'}
                  className="lg:hidden p-2 rounded-lg text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none cursor-pointer"
                  aria-label="Toggle navigation menu"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M3 6h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <path d="M3 20h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 pb-20 sm:pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="animate-pulse h-96 bg-slate-200 dark:bg-slate-700 rounded" />}>
            <Outlet />
          </Suspense>
        </main>

        <footer className="shrink-0 bg-[#091b33] text-slate-300 pt-16 pb-8 border-t-4 border-blue-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Footer content can be added here */}
          </div>
        </footer>
      </div>
    </ErrorBoundary>
  )
}