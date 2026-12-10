
function Article (){
    return(
        <>
            <div
                className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-indigo-100 flex items-center justify-center p-6">
                <div className="w-full max-w-md">
                    <a href="#"
                       className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24"
                             stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/>
                        </svg>
                        Back
                    </a>
                    <div className="rounded-[28px] border border-white/70 bg-white/80 p-8 shadow-2xl backdrop-blur-xl">
                        <div className="mt-6 text-center">
                            <h1 className="text-3xl font-bold text-slate-900">Create New Password</h1>
                            <p className="mt-3 text-sm leading-6 text-slate-500">
                                Your new password must be different from previously used passwords.
                            </p>
                        </div>
                        <form className="mt-8 space-y-5">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    New Password
                                </label>
                                <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24"
                   stroke="currentColor" stroke-width="1.8">
                <rect x="5" y="11" width="14" height="9" rx="2"/>
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 11V8a4 4 0 118 0v3"/>
              </svg>
            </span>
                                    <input type="password" placeholder="Enter new password"
                                           className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-12 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"/>
                                    <button type="button"
                                            className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-600">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                                             viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                                            <path stroke-linecap="round" stroke-linejoin="round"
                                                  d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/>
                                            <circle cx="12" cy="12" r="3"/>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Confirm Password
                                </label>
                                <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24"
                   stroke="currentColor" stroke-width="1.8">
                <rect x="5" y="11" width="14" height="9" rx="2"/>
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 11V8a4 4 0 118 0v3"/>
              </svg>
            </span>
                                    <input type="password" placeholder="Re-enter password"
                                           className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-12 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"/>
                                    <button type="button"
                                            className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-600">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                                             viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                                            <path stroke-linecap="round" stroke-linejoin="round"
                                                  d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/>
                                            <circle cx="12" cy="12" r="3"/>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            <div>
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="text-xs font-medium text-slate-600">Password Strength</span>
                                    <span className="text-xs font-semibold text-emerald-600">Strong</span>
                                </div>
                                <div className="flex gap-2">
                                    <div className="h-2 flex-1 rounded-full bg-emerald-500"></div>
                                    <div className="h-2 flex-1 rounded-full bg-emerald-500"></div>
                                    <div className="h-2 flex-1 rounded-full bg-emerald-500"></div>
                                    <div className="h-2 flex-1 rounded-full bg-emerald-500"></div>
                                </div>
                            </div>
                            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                                <p className="mb-3 text-sm font-semibold text-slate-800">Password Requirements</p>
                                <div className="space-y-2 text-sm text-slate-600">
                                    <div className="flex items-center gap-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-emerald-500"
                                             fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                                        </svg>
                                        At least 8 characters
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-emerald-500"
                                             fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                                        </svg>
                                        One uppercase letter
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-emerald-500"
                                             fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                                        </svg>
                                        One number & special character
                                    </div>
                                </div>
                            </div>
                            <button
                                className="w-full rounded-xl bg-slate-900 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-slate-800">
                                Update Password
                            </button>
                        </form>
                        <p className="mt-8 text-center text-sm text-slate-500">
                            Remember your password?
                            <a href="#" className="font-semibold text-slate-900 hover:underline">
                                Sign in
                            </a>
                        </p>
                    </div>
                </div>
            </div>
            
        </>
    )

}

export default Article