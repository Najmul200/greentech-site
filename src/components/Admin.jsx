import { useEffect, useState } from 'react';
import { hasSupabaseConfig, supabase } from '../lib/supabase';
import ProductsAdmin from './ProductsAdmin';

const ADMIN_EMAIL = 'asgreen013@gmail.com';

const sections = [
  { name: 'Overview', mark: 'OV', enabled: true },
  { name: 'Products', mark: 'PR', enabled: true },
  { name: 'Categories', mark: 'CA', phase: 'Phase 3' },
  { name: 'Slider', mark: 'SL', phase: 'Phase 3' },
  { name: 'About Us', mark: 'AU', phase: 'Phase 3' },
  { name: 'Settings', mark: 'ST', phase: 'Phase 3' },
];

function AdminLogin({ error, busy, onSubmit, configReady }) {
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState('');

  return (
    <main className="grid min-h-screen bg-slate-50 lg:grid-cols-[minmax(0,1fr)_minmax(380px,0.78fr)]">
      <section className="relative hidden overflow-hidden bg-[#0B1F33] px-12 py-14 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-emerald-300/15" aria-hidden="true" />
        <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full border border-emerald-300/15" aria-hidden="true" />
        <a href="/" className="relative z-10 inline-flex w-fit items-center gap-3 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300">
          <img src="/images/logo-clean.png" alt="A GreenTech Solution" className="h-12 w-auto rounded-md bg-white px-2 py-1" />
          <span className="text-sm font-bold tracking-wide">A GREENTECH SOLUTION</span>
        </a>
        <div className="relative z-10 max-w-xl pb-12">
          <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-emerald-300">Admin workspace</p>
          <h1 className="mt-5 text-5xl font-extrabold leading-tight tracking-tight">Manage your website with confidence.</h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">A clear workspace for the GreenTech team to keep site information up to date.</p>
        </div>
        <p className="relative z-10 text-xs text-slate-400">Private access for authorized GreenTech administrators.</p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <a href="/" className="mb-10 inline-flex items-center gap-3 lg:hidden">
            <img src="/images/logo-clean.png" alt="A GreenTech Solution" className="h-11 w-auto rounded-md bg-white px-2 py-1 shadow-sm" />
            <span className="text-xs font-extrabold tracking-wide text-slate-700">A GREENTECH SOLUTION</span>
          </a>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">Welcome back</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">Sign in to admin</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Use the administrator email and password created in Supabase.</p>

          {!configReady && (
            <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900" role="alert">
              Supabase settings are missing. Add <code className="font-bold">VITE_SUPABASE_URL</code> and <code className="font-bold">VITE_SUPABASE_PUBLISHABLE_KEY</code> (or the existing anon key name) to <code className="font-bold">.env</code>, then restart Vite.
            </p>
          )}

          <form className="mt-8 space-y-5" onSubmit={(event) => {
            event.preventDefault();
            onSubmit(email, password);
          }}>
            <div>
              <label htmlFor="admin-email" className="mb-2 block text-sm font-bold text-slate-800">Email address</label>
              <input id="admin-email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-950 outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100" />
            </div>
            <div>
              <label htmlFor="admin-password" className="mb-2 block text-sm font-bold text-slate-800">Password</label>
              <input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-950 outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100" />
            </div>
            {error && <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-800" role="alert">{error}</p>}
            <button type="submit" disabled={busy || !configReady} className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-emerald-700 px-5 text-sm font-extrabold text-white shadow-sm transition hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:opacity-60">
              {busy ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
          <p className="mt-6 text-center text-xs leading-5 text-slate-500">Admin access is limited to {ADMIN_EMAIL}.</p>
        </div>
      </section>
    </main>
  );
}

function AdminHome({ email, onSignOut, busy, activePage, setActivePage }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:flex">
      <aside className="border-b border-slate-200 bg-white lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:block lg:px-5 lg:py-6">
          <a href="/" className="flex min-w-0 items-center gap-3 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700">
            <img src="/images/logo-clean.png" alt="" className="h-10 w-auto rounded bg-white object-contain" />
            <span className="truncate text-sm font-extrabold text-slate-900">GreenTech Admin</span>
          </a>
          <button type="button" onClick={onSignOut} disabled={busy} className="min-h-10 shrink-0 rounded-lg border border-slate-200 px-3 text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50 lg:hidden">{busy ? 'Signing out…' : 'Sign out'}</button>
        </div>
        <nav aria-label="Admin pages" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:gap-1 lg:px-3 lg:py-3">
          {sections.map((section) => {
            const active = section.name === activePage;
            const itemClass = `flex min-h-10 shrink-0 items-center gap-3 rounded-lg px-3 text-sm ${active ? 'bg-emerald-50 font-extrabold text-emerald-800' : section.enabled ? 'font-semibold text-slate-700 hover:bg-slate-50' : 'font-semibold text-slate-400'}`;
            const contents = <><span className={`grid h-7 w-7 place-items-center rounded-md text-[9px] font-extrabold ${active ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-500'}`} aria-hidden="true">{section.mark}</span><span>{section.name}</span>{section.phase && <span className="hidden text-[10px] font-bold text-slate-400 sm:inline lg:ml-auto">{section.phase}</span>}</>;
            return section.enabled
              ? <button key={section.name} type="button" onClick={() => setActivePage(section.name)} className={`${itemClass} text-left`} aria-current={active ? 'page' : undefined}>{contents}</button>
              : <div key={section.name} className={itemClass} title={`Available in ${section.phase}`}>{contents}</div>;
          })}
        </nav>
        <div className="hidden border-t border-slate-200 p-4 lg:block">
          <p className="truncate text-xs font-bold text-slate-700">{email}</p>
          <button type="button" onClick={onSignOut} disabled={busy} className="mt-3 min-h-10 w-full rounded-lg border border-slate-200 px-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50">{busy ? 'Signing out…' : 'Sign out'}</button>
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-7 sm:px-7 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-3 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">Admin workspace</p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">{activePage}</h1>
              <p className="mt-2 text-sm text-slate-600">{activePage === 'Products' ? 'Manage products that appear on the GreenTech website.' : 'Your admin workspace for the GreenTech website.'}</p>
            </div>
            <span className="inline-flex min-h-9 w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 text-xs font-extrabold text-emerald-800"><span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />Signed in</span>
          </div>

          {activePage === 'Products' ? <ProductsAdmin /> : <><section aria-labelledby="phase-one-title" className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-50 text-lg font-extrabold text-emerald-800" aria-hidden="true">1</div>
              <div className="min-w-0">
                <h2 id="phase-one-title" className="text-lg font-extrabold text-slate-950">Supabase login connected</h2>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">Products now load from Supabase. The remaining site content will move into the dashboard in Phase 3.</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Signed in as</p>
                    <p className="mt-1 break-all text-sm font-extrabold text-slate-900">{email}</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Next phase</p>
                    <p className="mt-1 text-sm font-extrabold text-slate-900">Site content (Phase 3)</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section aria-labelledby="admin-pages-title" className="mt-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 id="admin-pages-title" className="text-lg font-extrabold text-slate-950">Admin pages</h2>
                <p className="mt-1 text-sm text-slate-600">Each area will become available in its planned phase.</p>
              </div>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {sections.slice(1).map((section) => (
                <button type="button" key={section.name} disabled={!section.enabled} onClick={() => setActivePage(section.name)} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:border-emerald-200 hover:bg-emerald-50/30 disabled:cursor-default disabled:hover:border-slate-200 disabled:hover:bg-white">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-slate-100 text-[10px] font-extrabold text-slate-500" aria-hidden="true">{section.mark}</span>
                  <div className="min-w-0"><h3 className="text-sm font-extrabold text-slate-900">{section.name}</h3><p className="mt-0.5 text-xs text-slate-500">{section.enabled ? 'Manage product catalogue' : `Coming in ${section.phase}`}</p></div>
                </button>
              ))}
            </div>
          </section></>}
        </div>
      </main>
    </div>
  );
}

export default function Admin() {
  const [session, setSession] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [activePage, setActivePage] = useState('Overview');

  useEffect(() => {
    if (!supabase) {
      setCheckingSession(false);
      return undefined;
    }

    let alive = true;
    supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!alive) return;
      if (sessionError) setError(sessionError.message);
      setSession(data?.session ?? null);
      setCheckingSession(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setError('');
    });

    return () => {
      alive = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email, password) => {
    if (!supabase) return;
    setBusy(true);
    setError('');
    const { data, error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (signInError) {
      setError(signInError.message);
    } else if (data.user?.email?.toLowerCase() !== ADMIN_EMAIL) {
      await supabase.auth.signOut();
      setError(`This account cannot access admin. Sign in with ${ADMIN_EMAIL}.`);
    }
    setBusy(false);
  };

  const signOut = async () => {
    if (!supabase) return;
    setBusy(true);
    const { error: signOutError } = await supabase.auth.signOut();
    if (signOutError) setError(signOutError.message);
    setBusy(false);
  };

  if (checkingSession) {
    return <main className="grid min-h-screen place-items-center bg-slate-50 px-5"><p className="rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm font-bold text-slate-600" role="status">Checking admin session…</p></main>;
  }

  if (session?.user?.email?.toLowerCase() === ADMIN_EMAIL) {
    return <AdminHome email={session.user.email} onSignOut={signOut} busy={busy} activePage={activePage} setActivePage={setActivePage} />;
  }

  return <AdminLogin error={error} busy={busy} onSubmit={signIn} configReady={hasSupabaseConfig} />;
}
