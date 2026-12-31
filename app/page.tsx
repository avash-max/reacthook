import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-1 items-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 px-4 py-16">
      <section className="mx-auto w-full max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
            Welcome to Mero App
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
            Everything starts
            <span className="block text-indigo-600">
              with your account.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Create your account, sign in, and explore Mero App.
            Simple and easy to use.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/login"
              className="rounded-xl bg-indigo-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="rounded-xl border border-slate-300 bg-white px-8 py-3.5 font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-700"
            >
              Create Account
            </Link>
          </div>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              Easy Registration
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Create an account using your name, email, and password.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              Secure Login
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Enter your email and password to access your account.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              Password Recovery
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Use the forgot-password page to begin password recovery.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}