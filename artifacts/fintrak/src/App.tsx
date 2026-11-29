import { useEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { ClerkProvider, Show, SignIn, SignUp, useClerk, useUser } from '@clerk/react';
import { publishableKeyFromHost } from '@clerk/react/internal';
import { shadcn } from '@clerk/themes';
import { zodResolver } from '@hookform/resolvers/zod';
import { QueryClient, QueryClientProvider, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Link, Redirect, Route, Router as WouterRouter, Switch, useLocation } from 'wouter';
import { z } from 'zod';
import {
  ArrowDownLeft, ArrowLeftRight, ArrowRight, ArrowUpRight, Banknote, BarChart3,
  BriefcaseBusiness, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight,
  CircleHelp, Coffee, CreditCard, House, LayoutDashboard, LogOut, Menu,
  Pencil, Plus, ReceiptText, Search, ShieldCheck, ShoppingBag, SlidersHorizontal,
  Sparkles, Tag, Trash2, TrendingUp, Utensils, Wallet, X,
} from 'lucide-react';
import {
  getGetDashboardSummaryQueryKey,
  getListCategoriesQueryKey,
  getListTransactionsQueryKey,
  useCreateTransaction,
  useDeleteTransaction,
  useGetDashboardSummary,
  useHealthCheck,
  useListCategories,
  useListTransactions,
  useUpdateTransaction,
} from '@workspace/api-client-react';
import type { Category, ListTransactionsParams, Transaction, TransactionInput } from '@workspace/api-client-react';
import { ErrorBoundary } from '@/components/error-boundary';
import { Form } from '@/components/ui/form';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';

const queryClient = new QueryClient();
const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
const clerkPubKey = publishableKeyFromHost(window.location.hostname, import.meta.env.VITE_CLERK_PUBLISHABLE_KEY);
const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL;
const stripBase = (path: string) => basePath && path.startsWith(basePath) ? path.slice(basePath.length) || '/' : path;
if (!clerkPubKey) throw new Error('Missing VITE_CLERK_PUBLISHABLE_KEY in .env file');

const clerkAppearance = {
  theme: shadcn,
  cssLayerName: 'clerk',
  options: {
    logoPlacement: 'inside' as const,
    logoLinkUrl: basePath || '/',
    logoImageUrl: `${window.location.origin}${basePath}/fintrac-logo.png`,
  },
  variables: {
    colorPrimary: '#10834f',
    colorForeground: '#152a43',
    colorMutedForeground: '#64746f',
    colorDanger: '#bd3e43',
    colorBackground: '#fffefa',
    colorInput: '#fffefa',
    colorInputForeground: '#152a43',
    colorNeutral: '#152a43',
    fontFamily: 'DM Sans',
    borderRadius: '14px',
  },
  elements: {
    rootBox: 'w-full flex justify-center',
    cardBox: 'bg-[#fffefa] rounded-[24px] w-[440px] max-w-full overflow-hidden border border-[#dce8df]',
    card: '!shadow-none !border-0 !bg-transparent !rounded-none',
    footer: '!shadow-none !border-0 !bg-transparent !rounded-none',
    headerTitle: 'text-[#152a43] font-semibold',
    headerSubtitle: 'text-[#64746f]',
    socialButtonsBlockButtonText: 'text-[#152a43] font-medium',
    formFieldLabel: 'text-[#23384d] font-medium',
    footerActionLink: 'text-[#10834f] font-semibold',
    footerActionText: 'text-[#64746f]',
    dividerText: 'text-[#64746f]',
    identityPreviewEditButton: 'text-[#10834f]',
    formFieldSuccessText: 'text-[#10834f]',
    alertText: 'text-[#152a43]',
    logoBox: 'mb-2',
    logoImage: 'max-h-12',
    socialButtonsBlockButton: 'border-[#dce8df] bg-white hover:bg-[#f2f8f3]',
    formButtonPrimary: 'bg-[#10834f] hover:bg-[#087246] text-white',
    formFieldInput: 'border-[#dce8df] bg-white text-[#152a43]',
    footerAction: 'text-[#64746f]',
    dividerLine: 'bg-[#dce8df]',
    alert: 'bg-[#eef7ef] border-[#dce8df]',
    otpCodeFieldInput: 'border-[#dce8df] text-[#152a43]',
    formFieldRow: 'mb-4',
    main: 'text-[#152a43]',
  },
};

const money = (value: number, compact = false) => new Intl.NumberFormat('en-ZA', {
  style: 'currency', currency: 'ZAR', notation: compact ? 'compact' : 'standard',
  maximumFractionDigits: compact ? 1 : 2,
}).format(value || 0);
const shortDate = (value: string) => new Intl.DateTimeFormat('en-ZA', { day: 'numeric', month: 'short' }).format(new Date(value));

function Brand({ inverse = false }: { inverse?: boolean }) {
  return <img
    src={`${basePath}/fintrac-logo.png`}
    alt="FinTrac"
    draggable={false}
    className={`h-auto w-[126px] select-none object-contain ${inverse ? 'brightness-0 invert' : ''}`}
  />;
}

function usePageMetadata(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    const descriptionMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const openGraphTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    const openGraphDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    const twitterTitle = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
    const twitterDescription = document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]');
    if (descriptionMeta) descriptionMeta.content = description;
    if (openGraphTitle) openGraphTitle.content = title;
    if (openGraphDescription) openGraphDescription.content = description;
    if (twitterTitle) twitterTitle.content = title;
    if (twitterDescription) twitterDescription.content = description;
  }, [title, description]);
}

function Button({ children, kind = 'primary', className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { kind?: 'primary' | 'quiet' | 'outline' }) {
  const styles = kind === 'primary'
    ? 'bg-leaf text-white hover:bg-leaf-dark shadow-[0_9px_22px_-12px_rgba(16,131,79,.55)]'
    : kind === 'outline'
      ? 'border border-line bg-white text-ink hover:border-leaf/50 hover:bg-mist'
      : 'text-muted-ink hover:bg-mist hover:text-ink';
  return <button className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition duration-200 active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-55 ${styles} ${className}`} {...props}>{children}</button>;
}

function HomePage() {
  usePageMetadata(
    'FinTrac | Personal finance, with clarity',
    'A clearer view of your everyday money. Track income and spending with FinTrac, a personal finance app designed for South Africa.',
  );
  return <>
    <Show when="signed-in"><Redirect to="/dashboard" /></Show>
    <Show when="signed-out">
      <main className="app-grain min-h-[100dvh] overflow-hidden bg-[#f8fbf7]">
        <header className="relative z-10 mx-auto flex max-w-[1240px] items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
          <Link href="/"><Brand /></Link>
          <nav className="hidden items-center gap-9 text-[13px] font-semibold text-[#536660] md:flex">
            <a href="#how-it-works" className="transition hover:text-leaf">How it works</a>
            <a href="#clarity" className="transition hover:text-leaf">A clearer picture</a>
          </nav>
          <div className="flex items-center gap-2.5">
            <Link href="/sign-in" className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-ink transition hover:bg-mist sm:inline-flex">Sign in</Link>
            <Link href="/sign-up" className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-ink px-4 text-sm font-semibold text-white transition hover:bg-[#244360]">
              Get started <ArrowRight size={15} />
            </Link>
          </div>
        </header>
        <section className="relative mx-auto grid max-w-[1240px] items-center gap-6 px-5 pb-16 pt-9 sm:px-8 sm:pb-24 md:grid-cols-[1.02fr_.98fr] md:pt-16 lg:px-12 lg:pb-28">
          <div className="relative z-10 max-w-[610px] page-in">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d8e9db] bg-white/75 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.13em] text-leaf">
              <span className="h-1.5 w-1.5 rounded-full bg-leaf" /> Money, made more human
            </div>
            <h1 className="font-display max-w-[660px] text-[clamp(3.25rem,8vw,6.9rem)] font-extrabold leading-[.93] tracking-[-.075em] text-ink">
              Know where<br />you <span className="relative inline-block text-leaf">stand.<svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 240 15" fill="none" aria-hidden="true"><path d="M3 11C60 2 159 1 235 8" stroke="#a9ddbf" strokeWidth="6" strokeLinecap="round" /></svg></span>
            </h1>
            <p className="mt-7 max-w-[445px] text-[16px] leading-7 text-[#52645e] sm:text-[18px] sm:leading-8">
              A little clarity changes everything. Track your everyday money and find a steadier rhythm, one transaction at a time.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/sign-up" className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-leaf px-6 text-[14px] font-bold text-white shadow-[0_12px_30px_-12px_rgba(16,131,79,.55)] transition hover:-translate-y-0.5 hover:bg-leaf-dark">
                Start with a clearer view <ArrowRight size={17} />
              </Link>
              <span className="inline-flex items-center gap-2 px-1 text-[12px] font-medium text-[#6a7a74]"><ShieldCheck size={15} className="text-leaf" /> Private by design</span>
            </div>
            <div className="mt-12 flex items-center gap-3 border-t border-[#dfe9e1] pt-5 text-[12px] text-[#6a7a74]">
              <div className="flex -space-x-2">
                {['S', 'N', 'T'].map((letter, i) => <span key={letter} className={`grid h-8 w-8 place-items-center rounded-full border-2 border-[#f8fbf7] text-[10px] font-bold text-ink ${['bg-[#d6eee0]', 'bg-[#f1dfc7]', 'bg-[#d9e8ed]'][i]}`}>{letter}</span>)}
              </div>
              <span>For real life, in South Africa.</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[540px] py-4 md:py-0">
            <div className="absolute -right-20 -top-16 h-[420px] w-[420px] rounded-full bg-[#e1f4e8] blur-2xl md:h-[510px] md:w-[510px]" />
            <div className="relative rotate-[1deg] rounded-[28px] border border-[#dce9de] bg-white p-5 shadow-[0_30px_90px_-38px_rgba(21,42,67,.25)] sm:p-7">
                <div className="flex items-center justify-between">
                <div><span className="text-[11px] font-semibold uppercase tracking-[.13em] text-[#82918a]">Illustrative sample figures</span><p className="mt-1 font-display text-lg font-bold text-ink">A sample dashboard</p></div>
                <span className="rounded-full bg-[#eaf6ed] px-3 py-1.5 text-[11px] font-bold text-leaf">Example</span>
              </div>
              <div className="mt-7 rounded-2xl bg-[#f4f9f4] p-5">
                <div className="flex items-end justify-between gap-3">
                  <div><p className="text-[12px] text-[#697a73]">Money left after spending</p><p className="font-data mt-1 text-[clamp(1.55rem,4vw,2.2rem)] font-bold tracking-[-.07em] text-ink">R 8,420<span className="text-[#a4b2ab]">.50</span></p></div>
                  <div className="pb-1 text-right"><span className="inline-flex items-center gap-1 text-[11px] font-bold text-leaf"><TrendingUp size={13} /> +8.4%</span><p className="mt-1 text-[10px] text-[#84928c]">vs last month</p></div>
                </div>
                <svg className="mt-5 h-[155px] w-full overflow-visible" viewBox="0 0 460 155" role="img" aria-label="Illustrative income and expenses over six months">
                  <defs><linearGradient id="fillGreen" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#1aa466" stopOpacity=".2" /><stop offset="1" stopColor="#1aa466" stopOpacity="0" /></linearGradient></defs>
                  {[25, 65, 105, 145].map(y => <path key={y} d={`M0 ${y}H460`} stroke="#e3ece5" strokeDasharray="3 7" />)}
                  <path d="M0 118C35 106 49 111 77 94S121 103 151 83 201 80 230 61 276 77 306 53 352 62 383 35 425 44 460 18V155H0Z" fill="url(#fillGreen)" />
                  <path d="M0 118C35 106 49 111 77 94S121 103 151 83 201 80 230 61 276 77 306 53 352 62 383 35 425 44 460 18" fill="none" stroke="#10834f" strokeWidth="3.5" strokeLinecap="round" />
                  {[77, 151, 230, 306, 383, 460].map((x, i) => <circle key={x} cx={x} cy={[94, 83, 61, 53, 35, 18][i]} r="4" fill="white" stroke="#10834f" strokeWidth="2.5" />)}
                  <g fill="#81918a" fontSize="10" fontFamily="DM Sans"><text x="0" y="153">Oct</text><text x="90" y="153">Nov</text><text x="180" y="153">Dec</text><text x="270" y="153">Jan</text><text x="360" y="153">Feb</text><text x="430" y="153">Mar</text></g>
                </svg>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[#e7eee8] p-4"><span className="flex items-center gap-2 text-[11px] text-[#71817a]"><span className="h-2 w-2 rounded-full bg-leaf" /> Income</span><p className="font-data mt-2 text-[17px] font-bold text-ink">R 22,600</p><p className="mt-1 text-[10px] text-[#87958e]">A good month taking shape</p></div>
                <div className="rounded-2xl border border-[#e7eee8] p-4"><span className="flex items-center gap-2 text-[11px] text-[#71817a]"><span className="h-2 w-2 rounded-full bg-[#e1a563]" /> Spent</span><p className="font-data mt-2 text-[17px] font-bold text-ink">R 14,179</p><p className="mt-1 text-[10px] text-[#87958e]">A picture, not a judgement</p></div>
              </div>
              <div className="absolute -bottom-5 -left-8 hidden items-center gap-3 rounded-2xl border border-[#e0eae2] bg-white px-4 py-3 shadow-[0_15px_30px_-20px_rgba(21,42,67,.38)] sm:flex">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#e7f5eb] text-leaf"><Check size={17} /></span>
                <div><p className="text-[11px] font-bold text-ink">A little more breathing room</p><p className="mt-0.5 text-[10px] text-[#82918a]">Your spending is trending down</p></div>
              </div>
            </div>
            <div className="absolute -right-3 top-12 hidden h-14 w-14 rotate-12 items-center justify-center rounded-2xl border border-white bg-[#dff2e4] text-leaf shadow-sm sm:flex"><BarChart3 size={24} /></div>
          </div>
        </section>
        <section id="how-it-works" className="border-y border-[#e0e9e1] bg-white/75">
          <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-12 sm:px-8 md:grid-cols-[.8fr_2fr] md:items-center lg:px-12 lg:py-14">
            <div><span className="text-[11px] font-bold uppercase tracking-[.15em] text-leaf">Small steps. Clearer days.</span><h2 className="font-display mt-2 text-2xl font-extrabold tracking-[-.05em] text-ink">Start where you are.</h2></div>
            <div className="grid gap-5 sm:grid-cols-3">
              {[{ no: '01', title: 'Add the everyday', text: 'Capture money in and money out, as life happens.', icon: Plus }, { no: '02', title: 'See the shape of it', text: 'Notice your patterns without getting lost in numbers.', icon: BarChart3 }, { no: '03', title: 'Choose what comes next', text: 'Make your next money move with a little more confidence.', icon: ArrowRight }].map(({ no, title, text, icon: Icon }) =>
                <div key={no} className="group border-l border-[#d9e9dd] pl-4 transition hover:border-leaf"><div className="flex items-center justify-between"><span className="font-data text-[10px] text-[#93a19a]">{no}</span><Icon size={16} className="text-leaf transition group-hover:translate-x-1" /></div><h3 className="mt-3 text-sm font-bold text-ink">{title}</h3><p className="mt-1.5 text-[12px] leading-5 text-[#75847d]">{text}</p></div>
              )}
            </div>
          </div>
        </section>
        <section id="clarity" className="mx-auto grid max-w-[1240px] items-center gap-8 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24 lg:px-12">
          <div className="max-w-md"><span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.14em] text-leaf"><Sparkles size={14} /> Built for the bigger picture</span><h2 className="font-display mt-4 text-4xl font-extrabold leading-[1.02] tracking-[-.06em] text-ink sm:text-5xl">Less guessing.<br />More <span className="text-leaf">grounding.</span></h2><p className="mt-5 text-[14px] leading-7 text-[#64746d]">Life moves quickly. FinTrac gives your finances a place to settle, so you can see what is happening and decide what matters next.</p><Link href="/sign-up" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-leaf transition hover:gap-3">Find your footing <ArrowRight size={16} /></Link></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="min-h-[170px] rounded-[24px] bg-ink p-5 text-white sm:min-h-[200px] sm:p-7"><Wallet className="text-[#80d4a4]" size={22} /><p className="mt-8 font-display text-[22px] font-bold tracking-[-.04em]">All in one place.</p><p className="mt-2 text-[12px] leading-5 text-[#c0d0cd]">Income and spending, side by side.</p></div>
            <div className="mt-8 min-h-[170px] rounded-[24px] bg-[#e2f2e6] p-5 text-ink sm:min-h-[200px] sm:p-7"><ShieldCheck className="text-leaf" size={22} /><p className="mt-8 font-display text-[22px] font-bold tracking-[-.04em]">Your pace, your path.</p><p className="mt-2 text-[12px] leading-5 text-[#64746d]">No pressure to be perfect. Just progress.</p></div>
          </div>
        </section>
        <section className="px-5 pb-14 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 rounded-[28px] bg-[#dff2e4] px-6 py-8 sm:px-10 md:flex-row md:items-center md:py-10">
            <div><p className="text-[11px] font-bold uppercase tracking-[.14em] text-leaf">A good place to begin</p><h2 className="font-display mt-2 text-2xl font-extrabold tracking-[-.05em] text-ink sm:text-3xl">Your money story is already happening.</h2></div>
            <Link href="/sign-up" className="inline-flex min-h-12 shrink-0 items-center gap-3 rounded-xl bg-leaf px-5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-leaf-dark">Write the next page <ArrowRight size={16} /></Link>
          </div>
        </section>
        <footer className="mx-auto flex max-w-[1240px] flex-col gap-3 border-t border-[#e0e9e1] px-5 py-6 text-[11px] text-[#75847d] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <Brand /><p>Personal finance, with a little more perspective.</p><p>FinTrac · South Africa</p>
        </footer>
      </main>
    </Show>
  </>;
}

function ClerkQueryClientCacheInvalidator() {
  const { addListener } = useClerk();
  const client = useQueryClient();
  const prevId = useRef<string | null | undefined>(undefined);
  useEffect(() => {
    const unsubscribe = addListener(({ user }) => {
      const id = user?.id ?? null;
      if (prevId.current !== undefined && prevId.current !== id) client.clear();
      prevId.current = id;
    });
    return unsubscribe;
  }, [addListener, client]);
  return null;
}

function ClerkProviderWithRoutes() {
  const [, setLocation] = useLocation();
  return <ClerkProvider
    publishableKey={clerkPubKey}
    proxyUrl={clerkProxyUrl}
    appearance={clerkAppearance}
    signInUrl={`${basePath}/sign-in`}
    signUpUrl={`${basePath}/sign-up`}
    localization={{ signIn: { start: { title: 'Welcome back', subtitle: 'Your money picture is right where you left it.' } }, signUp: { start: { title: 'A clearer view starts here', subtitle: 'Create your FinTrac account.' } } }}
    routerPush={(to) => setLocation(stripBase(to))}
    routerReplace={(to) => setLocation(stripBase(to), { replace: true })}
  >
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ClerkQueryClientCacheInvalidator />
        <AppRoutes />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  </ClerkProvider>;
}

function AppRoutes() {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/sign-in/*?" component={SignInPage} />
      <Route path="/sign-up/*?" component={SignUpPage} />
      <Route path="/dashboard" component={DashboardGate} />
      <Route path="/transactions" component={TransactionsGate} />
      <Route component={NotFound} />
    </Switch>
  </ErrorBoundary>;
}

function SignInPage() {
  usePageMetadata('Sign in to FinTrac', 'Sign in to view and manage your personal finances.');
  return <div className="app-grain flex min-h-[100dvh] flex-col items-center justify-center gap-5 bg-[#f1f8f2] px-4 py-10"><Link href="/" className="mb-1"><Brand /></Link><SignIn routing="path" path={`${basePath}/sign-in`} signUpUrl={`${basePath}/sign-up`} /></div>;
}
function SignUpPage() {
  usePageMetadata('Create a FinTrac account', 'Create a private FinTrac account to track your income and spending.');
  return <div className="app-grain flex min-h-[100dvh] flex-col items-center justify-center gap-5 bg-[#f1f8f2] px-4 py-10"><Link href="/" className="mb-1"><Brand /></Link><SignUp routing="path" path={`${basePath}/sign-up`} signInUrl={`${basePath}/sign-in`} /></div>;
}
function DashboardGate() { return <><Show when="signed-in"><Dashboard /></Show><Show when="signed-out"><Redirect to="/" /></Show></>; }
function TransactionsGate() { return <><Show when="signed-in"><Transactions /></Show><Show when="signed-out"><Redirect to="/" /></Show></>; }

function AppShell({ children, active, title, subtitle, onAdd }: { children: ReactNode; active: 'dashboard' | 'transactions'; title: string; subtitle: string; onAdd: () => void }) {
  const { user } = useUser();
  const { signOut } = useClerk();
  const health = useHealthCheck({ query: { refetchInterval: 60_000 }, request: { credentials: 'include' } });
  const [mobileOpen, setMobileOpen] = useState(false);
  const userInitial = (user?.firstName?.[0] || user?.primaryEmailAddress?.emailAddress?.[0] || 'F').toUpperCase();
  return <div className="min-h-[100dvh] bg-[#f4f8f4] text-ink">
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[244px] flex-col bg-[#172f49] px-4 py-5 text-[#d9e8e3] lg:flex">
      <Link href="/dashboard" className="mb-9 px-3"><Brand inverse /></Link>
      <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[.16em] text-[#8ba59e]">Your space</div>
      <nav className="space-y-1">
        <Link href="/dashboard" className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition ${active === 'dashboard' ? 'bg-white/10 text-white' : 'text-[#b4c8c1] hover:bg-white/5 hover:text-white'}`}><LayoutDashboard size={17} /> Overview</Link>
        <Link href="/transactions" className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition ${active === 'transactions' ? 'bg-white/10 text-white' : 'text-[#b4c8c1] hover:bg-white/5 hover:text-white'}`}><ArrowLeftRight size={17} /> Transactions</Link>
      </nav>
      <div className="mt-auto rounded-2xl border border-white/10 bg-white/[.055] p-4">
        <span className="flex items-center gap-2 text-[11px] font-semibold text-[#c6d8d0]"><span className={`h-1.5 w-1.5 rounded-full ${health.isError ? 'bg-[#e29e77]' : 'bg-[#78d9a3]'}`} /> {health.isError ? 'Connection needs a moment' : 'Your account is secure'}</span>
        <p className="mt-2 text-[10px] leading-4 text-[#91a9a1]">Take it one day, one decision at a time.</p>
      </div>
      <div className="mt-4 flex items-center gap-3 border-t border-white/10 px-2 pt-4">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#d1efdc] text-[12px] font-bold text-[#157248]">{userInitial}</span>
        <div className="min-w-0 flex-1"><p className="truncate text-[12px] font-semibold text-white">{user?.firstName || 'Your account'}</p><p className="truncate text-[10px] text-[#9bb1aa]">{user?.primaryEmailAddress?.emailAddress}</p></div>
        <button aria-label="Sign out" data-testid="button-sign-out" onClick={() => signOut({ redirectUrl: basePath || '/' })} className="rounded-lg p-2 text-[#a6bcb4] transition hover:bg-white/10 hover:text-white"><LogOut size={15} /></button>
      </div>
    </aside>
    {mobileOpen && <button aria-label="Close navigation" className="fixed inset-0 z-40 bg-ink/30 lg:hidden" onClick={() => setMobileOpen(false)} />}
    <aside className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col bg-[#172f49] px-4 py-5 text-[#d9e8e3] transition-transform lg:hidden ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="mb-8 flex items-center justify-between px-2"><Link href="/dashboard" onClick={() => setMobileOpen(false)}><Brand inverse /></Link><button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="rounded-lg p-2 text-white"><X size={18} /></button></div>
      <nav className="space-y-1"><Link href="/dashboard" onClick={() => setMobileOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${active === 'dashboard' ? 'bg-white/10 text-white' : 'text-[#b4c8c1]'}`}><LayoutDashboard size={17} /> Overview</Link><Link href="/transactions" onClick={() => setMobileOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${active === 'transactions' ? 'bg-white/10 text-white' : 'text-[#b4c8c1]'}`}><ArrowLeftRight size={17} /> Transactions</Link></nav>
      <Button kind="primary" onClick={() => { setMobileOpen(false); onAdd(); }} className="mt-6 w-full"><Plus size={16} /> Add transaction</Button>
      <div className="mt-auto flex items-center gap-3 border-t border-white/10 px-2 pt-4"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#d1efdc] text-[12px] font-bold text-[#157248]">{userInitial}</span><div className="min-w-0 flex-1"><p className="truncate text-[12px] font-semibold text-white">{user?.firstName || 'Your account'}</p><p className="truncate text-[10px] text-[#9bb1aa]">{user?.primaryEmailAddress?.emailAddress}</p></div><button aria-label="Sign out" onClick={() => signOut({ redirectUrl: basePath || '/' })} className="p-2 text-[#a6bcb4]"><LogOut size={15} /></button></div>
    </aside>
    <div className="min-h-[100dvh] lg:pl-[244px]">
      <header className="sticky top-0 z-20 border-b border-[#e2ebe4] bg-[#f8fbf8]/90 backdrop-blur-xl">
        <div className="mx-auto flex min-h-[69px] max-w-[1470px] items-center justify-between gap-3 px-4 sm:px-7 lg:px-10">
          <div className="flex min-w-0 items-center gap-3">
            <button aria-label="Open navigation" data-testid="button-open-menu" onClick={() => setMobileOpen(true)} className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-ink hover:bg-mist lg:hidden"><Menu size={19} /></button>
            <div className="min-w-0"><p className="truncate text-[14px] font-bold text-ink sm:text-[15px]">{title}</p><p className="hidden truncate text-[11px] text-[#74847d] sm:block">{subtitle}</p></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1.5 rounded-full border border-[#dce8df] bg-white px-3 py-1.5 text-[10px] font-medium text-[#6e8077] sm:flex"><span className="h-1.5 w-1.5 rounded-full bg-leaf" /> ZAR · South Africa</div>
            <Button onClick={onAdd} className="h-9 min-h-9 rounded-xl px-3 text-[12px] sm:px-4 sm:text-[13px]" data-testid="button-add-transaction"><Plus size={15} /><span className="hidden sm:inline">Add transaction</span><span className="sm:hidden">Add</span></Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-[1470px] px-4 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-9">{children}</main>
    </div>
  </div>;
}

function Dashboard() {
  usePageMetadata('Overview | FinTrac', 'Your income, spending, and recent transaction activity in one private overview.');
  const [modalOpen, setModalOpen] = useState(false);
  const [transactionToEdit, setTransactionToEdit] = useState<Transaction>();
  const { user } = useUser();
  const summary = useGetDashboardSummary({ request: { credentials: 'include' } });
  const categories = useListCategories({ request: { credentials: 'include' } });
  return <AppShell active="dashboard" title="Your overview" subtitle="A little more clarity for the month ahead." onAdd={() => setModalOpen(true)}>
    {summary.isLoading ? <DashboardSkeleton /> : summary.isError ? <ErrorState retry={() => summary.refetch()} /> : summary.data ? <div className="page-in space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div><p className="text-[11px] font-semibold uppercase tracking-[.13em] text-leaf">A clear look at the last 30 days</p><h1 className="font-display mt-1 text-[28px] font-extrabold tracking-[-.055em] text-ink sm:text-[34px]">Good to see you{user?.firstName ? `, ${user.firstName}` : ''}.</h1><p className="mt-1 text-[13px] text-[#72827b]">Your money story, without the noise.</p></div>
        <div className="flex items-center gap-2 self-start rounded-xl border border-[#dfe9e1] bg-white px-3 py-2 text-[11px] font-semibold text-[#66776f] sm:self-auto"><CalendarDays size={14} className="text-leaf" /> {shortDate(summary.data.periodStart)} – {shortDate(summary.data.periodEnd)}</div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard label="Money in" value={summary.data.totalIncome} caption="Income across the last 30 days" icon={ArrowDownLeft} tone="green" />
        <MetricCard label="Money out" value={summary.data.totalExpenses} caption="Spending across the last 30 days" icon={ArrowUpRight} tone="amber" />
        <MetricCard label="Cashflow" value={summary.data.netCashflow} caption="What remains after spending" icon={Wallet} tone={summary.data.netCashflow >= 0 ? 'navy' : 'rose'} />
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.55fr_1fr]">
        <section className="rounded-[22px] border border-[#e0e9e2] bg-white p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3"><div><p className="text-[11px] font-semibold uppercase tracking-[.1em] text-[#82918a]">Over time</p><h2 className="font-display mt-1 text-[18px] font-bold tracking-[-.035em] text-ink">Income & spending</h2></div><span className="flex items-center gap-3 text-[10px] text-[#718079]"><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-leaf" /> Income</span><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#e6a965]" /> Expenses</span></span></div>
          <SpendingChart periods={summary.data.spendingPeriods} />
        </section>
        <section className="rounded-[22px] border border-[#e0e9e2] bg-white p-5 sm:p-6">
          <div className="flex items-start justify-between"><div><p className="text-[11px] font-semibold uppercase tracking-[.1em] text-[#82918a]">Where it goes</p><h2 className="font-display mt-1 text-[18px] font-bold tracking-[-.035em] text-ink">Spending by category</h2></div><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#eaf6ed] text-leaf"><Tag size={16} /></span></div>
          <CategoryBreakdown categories={summary.data.categorySpending} />
        </section>
      </div>
      <section className="overflow-hidden rounded-[22px] border border-[#e0e9e2] bg-white">
        <div className="flex items-center justify-between gap-3 px-5 py-5 sm:px-6"><div><p className="text-[11px] font-semibold uppercase tracking-[.1em] text-[#82918a]">Just added</p><h2 className="font-display mt-1 text-[18px] font-bold tracking-[-.035em] text-ink">Recent transactions</h2></div><Link href="/transactions" className="inline-flex items-center gap-1.5 text-[12px] font-bold text-leaf hover:gap-2.5">View all <ArrowRight size={14} /></Link></div>
        <TransactionRows items={summary.data.recentTransactions} onEdit={item => { setTransactionToEdit(item); setModalOpen(true); }} compact />
      </section>
      <p className="flex items-center justify-center gap-2 pb-1 pt-1 text-center text-[10px] text-[#8a9891]"><ShieldCheck size={13} className="text-leaf" /> A clearer picture, at your pace.</p>
    </div> : null}
    {modalOpen && <TransactionModal categories={categories.data || []} transaction={transactionToEdit} onClose={() => { setModalOpen(false); setTransactionToEdit(undefined); }} />}
  </AppShell>;
}

function MetricCard({ label, value, caption, icon: Icon, tone }: { label: string; value: number; caption: string; icon: typeof Wallet; tone: 'green' | 'amber' | 'navy' | 'rose' }) {
  const toneStyles = { green: 'bg-[#e8f5eb] text-[#13804c]', amber: 'bg-[#fff2e2] text-[#bd7a31]', navy: 'bg-[#e9f0f5] text-[#345b78]', rose: 'bg-[#fbecee] text-[#b43e49]' };
  return <article className="rounded-[20px] border border-[#e0e9e2] bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-25px_rgba(21,42,67,.45)]">
    <div className="flex items-center justify-between"><span className="text-[12px] font-semibold text-[#718078]">{label}</span><span className={`grid h-9 w-9 place-items-center rounded-xl ${toneStyles[tone]}`}><Icon size={17} /></span></div>
    <p className="font-data mt-4 text-[25px] font-bold tracking-[-.07em] text-ink sm:text-[28px]">{money(value)}</p>
    <p className="mt-1 text-[11px] text-[#89968f]">{caption}</p>
  </article>;
}

function SpendingChart({ periods }: { periods: { month: string; income: number; expenses: number }[] }) {
  if (!periods.some((period) => period.income > 0 || period.expenses > 0)) return <div className="mt-5 grid min-h-[205px] place-items-center rounded-2xl bg-[#f5f9f5] px-6 text-center"><div><span className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-[#e3f3e7] text-leaf"><BarChart3 size={19} /></span><p className="mt-3 text-[13px] font-semibold text-ink">Your trend will take shape here</p><p className="mt-1 max-w-[240px] text-[11px] leading-5 text-[#7b8982]">Add a few transactions and your month-to-month picture will appear.</p></div></div>;
  const width = 620, height = 220, padL = 42, padR = 14, padT = 14, padB = 31;
  const max = Math.max(...periods.map(p => Math.max(p.income, p.expenses)), 1) * 1.15;
  const innerH = height - padT - padB, slot = (width - padL - padR) / periods.length, barW = Math.min(19, slot * .25);
  const fmt = (val: number) => val >= 1000 ? `R${Math.round(val / 1000)}k` : `R${Math.round(val)}`;
  return <div className="mt-5 w-full overflow-hidden">
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full" role="img" aria-label="Monthly income and expenses comparison">
      {[0, 1, 2, 3].map(i => { const y = padT + i * innerH / 3; return <g key={i}><path d={`M${padL} ${y}H${width - padR}`} stroke="#e8eee9" strokeDasharray="3 6" /><text x="0" y={y + 3} fontSize="9" fill="#8a9891" fontFamily="Space Mono">{fmt(max * (1 - i / 3))}</text></g>; })}
      {periods.map((p, i) => {
        const center = padL + slot * (i + .5), incomeH = p.income / max * innerH, expenseH = p.expenses / max * innerH;
        const label = new Date(`${p.month}-01T00:00:00`).toLocaleDateString('en-ZA', { month: 'short' });
        return <g key={`${p.month}-${i}`} className="transition"><rect x={center - barW - 2} y={padT + innerH - incomeH} width={barW} height={incomeH} rx="5" fill="#13804c" opacity=".86"><title>{`${label} income ${money(p.income)}`}</title></rect><rect x={center + 2} y={padT + innerH - expenseH} width={barW} height={expenseH} rx="5" fill="#e6a965" opacity=".9"><title>{`${label} expenses ${money(p.expenses)}`}</title></rect><text x={center} y={height - 7} textAnchor="middle" fontSize="10" fill="#7c8b83" fontFamily="DM Sans">{label}</text></g>;
      })}
    </svg>
  </div>;
}

const categoryPalette = ['#13804c', '#e6a965', '#477b9e', '#d27d79', '#769c7a', '#8790bc'];
function CategoryBreakdown({ categories }: { categories: { categoryId: string; categoryName: string; amount: number; share: number }[] }) {
  if (!categories.length) return <div className="mt-5 grid min-h-[205px] place-items-center rounded-2xl bg-[#f5f9f5] px-6 text-center"><div><span className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-[#e3f3e7] text-leaf"><Tag size={18} /></span><p className="mt-3 text-[13px] font-semibold text-ink">Categories make patterns visible</p><p className="mt-1 max-w-[230px] text-[11px] leading-5 text-[#7b8982]">Once you record spending, see what has been taking up the most room.</p></div></div>;
  const total = categories.reduce((sum, item) => sum + item.amount, 0);
  let cursor = 0;
  const stops = categories.map((item, index) => {
    const start = cursor; cursor += total ? item.amount / total * 100 : 0;
    return `${categoryPalette[index % categoryPalette.length]} ${start}% ${cursor}%`;
  }).join(', ');
  return <div className="mt-6">
    <div className="mx-auto grid h-[130px] w-[130px] place-items-center rounded-full" style={{ background: `conic-gradient(${stops})` }}>
      <div className="grid h-[91px] w-[91px] place-items-center rounded-full bg-white text-center"><div><p className="font-data text-[16px] font-bold tracking-[-.08em] text-ink">{money(total, true)}</p><p className="mt-0.5 text-[9px] text-[#82918a]">spent total</p></div></div>
    </div>
    <div className="mt-6 space-y-3">
      {categories.slice(0, 5).map((item, index) => <div key={item.categoryId} className="flex items-center gap-2.5"><span className="h-2 w-2 shrink-0 rounded-full" style={{ background: categoryPalette[index % categoryPalette.length] }} /><span className="min-w-0 flex-1 truncate text-[11px] font-medium text-[#53645d]">{item.categoryName}</span><span className="font-data text-[10px] text-[#73817b]">{Math.round(item.share)}%</span><span className="font-data w-[75px] text-right text-[10px] font-bold text-ink">{money(item.amount)}</span></div>)}
    </div>
  </div>;
}

function DashboardSkeleton() {
  return <div className="animate-pulse space-y-6" aria-label="Loading your overview"><div className="h-16 w-64 rounded-2xl bg-[#e5eee6]" /><div className="grid gap-4 sm:grid-cols-3">{[1,2,3].map(n => <div key={n} className="h-[138px] rounded-[20px] bg-white p-5"><div className="h-4 w-24 rounded bg-[#e6eee7]" /><div className="mt-6 h-7 w-36 rounded bg-[#e6eee7]" /></div>)}</div><div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]"><div className="h-[300px] rounded-[22px] bg-white" /><div className="h-[300px] rounded-[22px] bg-white" /></div></div>;
}
function ErrorState({ retry }: { retry: () => void }) {
  return <div className="grid min-h-[55vh] place-items-center rounded-[24px] border border-[#e0e9e2] bg-white p-8 text-center"><div><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#fff2e2] text-[#b87934]"><CircleHelp size={21} /></span><h2 className="font-display mt-4 text-xl font-bold text-ink">We couldn't bring that into focus.</h2><p className="mt-2 max-w-sm text-[13px] leading-6 text-[#75847d]">Your money is still yours. Give it another moment and try again.</p><Button onClick={retry} className="mt-5">Try again</Button></div></div>;
}

function TransactionRows({ items, onEdit, onDelete, compact = false }: { items: Transaction[]; onEdit?: (item: Transaction) => void; onDelete?: (item: Transaction) => void; compact?: boolean }) {
  if (!items.length) return <div className="flex flex-col items-center px-6 py-12 text-center"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#e9f5ec] text-leaf"><ReceiptText size={21} /></span><p className="mt-4 text-[14px] font-bold text-ink">A fresh page, ready when you are.</p><p className="mt-1 max-w-[280px] text-[12px] leading-5 text-[#7b8982]">Your transactions will find their home here. Start with one from today.</p></div>;
  return <div className="divide-y divide-[#edf1ed]">
    {items.map(item => <TransactionRow key={item.id} item={item} onEdit={onEdit} onDelete={onDelete} compact={compact} />)}
  </div>;
}
function TransactionRow({ item, onEdit, onDelete, compact }: { item: Transaction; onEdit?: (item: Transaction) => void; onDelete?: (item: Transaction) => void; compact: boolean }) {
  const positive = item.type === 'income';
  const CategoryIcon = iconForCategory(item.categoryName);
  return <div data-testid={`row-transaction-${item.id}`} className={`group flex items-center gap-3 px-4 transition hover:bg-[#fafcf9] sm:px-6 ${compact ? 'py-3' : 'py-3.5'}`}>
    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${positive ? 'bg-[#e7f5ea] text-leaf' : 'bg-[#f1f4f1] text-[#72827a]'}`}><CategoryIcon size={15} /></span>
    <div className="min-w-0 flex-1"><p className="truncate text-[12px] font-semibold text-ink">{item.description}</p><p className="mt-0.5 truncate text-[10px] text-[#89968f]">{item.categoryName}{item.merchant ? ` · ${item.merchant}` : ''} <span className="px-1">·</span> {shortDate(item.transactionDate)}</p></div>
    <span className={`font-data shrink-0 text-[11px] font-bold sm:text-[12px] ${positive ? 'text-leaf' : 'text-ink'}`}>{positive ? '+' : '−'}{money(item.amount)}</span>
    {(onEdit || onDelete) && <div className="flex shrink-0 opacity-100 sm:opacity-0 sm:transition group-hover:opacity-100">
      {onEdit && <button aria-label={`Edit ${item.description}`} data-testid={`button-edit-${item.id}`} onClick={() => onEdit(item)} className="grid h-8 w-8 place-items-center rounded-lg text-[#809088] hover:bg-[#e8f4eb] hover:text-leaf"><Pencil size={14} /></button>}
      {onDelete && <button aria-label={`Delete ${item.description}`} data-testid={`button-delete-${item.id}`} onClick={() => onDelete(item)} className="grid h-8 w-8 place-items-center rounded-lg text-[#809088] hover:bg-[#fbecee] hover:text-[#b43e49]"><Trash2 size={14} /></button>}
    </div>}
  </div>;
}
function iconForCategory(name: string) {
  const category = name.toLowerCase();
  if (category.includes('food') || category.includes('grocer') || category.includes('dining')) return Utensils;
  if (category.includes('transport') || category.includes('travel')) return CreditCard;
  if (category.includes('shop')) return ShoppingBag;
  if (category.includes('salary') || category.includes('income')) return Banknote;
  if (category.includes('coffee')) return Coffee;
  if (category.includes('business')) return BriefcaseBusiness;
  return ReceiptText;
}

function Transactions() {
  usePageMetadata('Transactions | FinTrac', 'Search, filter, add, and edit your personal income and expense records.');
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [modal, setModal] = useState<{ open: boolean; item?: Transaction }>({ open: false });
  const [deleting, setDeleting] = useState<Transaction | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const categories = useListCategories({ request: { credentials: 'include' } });
  const params: ListTransactionsParams = {
    page, pageSize, search: search.trim() || undefined,
    type: type ? type as 'income' | 'expense' : undefined,
    categoryId: categoryId || undefined, from: from || undefined, to: to || undefined,
    minAmount: minAmount ? Number(minAmount) : undefined, maxAmount: maxAmount ? Number(maxAmount) : undefined,
  };
  const transactions = useListTransactions(params, { request: { credentials: 'include' } });
  const remove = useDeleteTransaction({ request: { credentials: 'include' } });
  const data = transactions.data;
  const totalPages = data?.totalPages || 1;
  const resetFilters = () => { setSearch(''); setType(''); setCategoryId(''); setFrom(''); setTo(''); setMinAmount(''); setMaxAmount(''); setPage(1); };
  const hasFilters = !!(search || type || categoryId || from || to || minAmount || maxAmount);
  return <AppShell active="transactions" title="Transactions" subtitle="A thoughtful record of the money moving through your days." onAdd={() => setModal({ open: true })}>
    <div className="page-in space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div><p className="text-[11px] font-semibold uppercase tracking-[.13em] text-leaf">The details, in one place</p><h1 className="font-display mt-1 text-[28px] font-extrabold tracking-[-.055em] text-ink sm:text-[34px]">Transactions</h1><p className="mt-1 text-[13px] text-[#72827b]">Everyday money, captured as it happens.</p></div>
        {data && <span className="rounded-full border border-[#dfe9e1] bg-white px-3 py-1.5 text-[11px] font-medium text-[#72827b]">{data.total} {data.total === 1 ? 'entry' : 'entries'}</span>}
      </div>
      <section className="rounded-[22px] border border-[#e0e9e2] bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <label className="relative min-w-0 flex-1"><Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8a9891]" /><input aria-label="Search transactions" data-testid="input-search-transactions" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search a description or merchant" className="h-11 w-full rounded-xl border border-[#dfe8e0] bg-[#fbfdfb] pl-10 pr-4 text-[12px] text-ink outline-none transition placeholder:text-[#9ba8a1] focus:border-leaf/60 focus:ring-4 focus:ring-[#dff2e4]" /></label>
          <Button kind="outline" aria-expanded={filtersOpen} data-testid="button-toggle-filters" onClick={() => setFiltersOpen(value => !value)} className={filtersOpen ? 'border-leaf/40 bg-[#eff8f1] text-leaf' : ''}><SlidersHorizontal size={15} /> Filters {hasFilters && <span className="grid h-5 w-5 place-items-center rounded-full bg-leaf text-[10px] text-white">!</span>}<ChevronDown size={14} className={`transition ${filtersOpen ? 'rotate-180' : ''}`} /></Button>
        </div>
        {filtersOpen && <div className="mt-4 grid gap-3 border-t border-[#edf1ed] pt-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="grid gap-1.5 text-[10px] font-semibold text-[#66776f]">Kind<select aria-label="Transaction type filter" data-testid="filter-type" value={type} onChange={e => { setType(e.target.value); setPage(1); }} className="h-10 rounded-xl border border-[#dfe8e0] bg-white px-3 text-[12px] text-ink outline-none focus:border-leaf/60"><option value="">All types</option><option value="expense">Expenses</option><option value="income">Income</option></select></label>
          <label className="grid gap-1.5 text-[10px] font-semibold text-[#66776f]">Category<select aria-label="Category filter" data-testid="filter-category" value={categoryId} onChange={e => { setCategoryId(e.target.value); setPage(1); }} className="h-10 rounded-xl border border-[#dfe8e0] bg-white px-3 text-[12px] text-ink outline-none focus:border-leaf/60"><option value="">All categories</option>{(categories.data || []).map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}</select></label>
          <label className="grid gap-1.5 text-[10px] font-semibold text-[#66776f]">From<input type="date" aria-label="Date from" data-testid="filter-from-date" value={from} onChange={e => { setFrom(e.target.value); setPage(1); }} className="h-10 rounded-xl border border-[#dfe8e0] bg-white px-3 text-[12px] text-ink outline-none focus:border-leaf/60" /></label>
          <label className="grid gap-1.5 text-[10px] font-semibold text-[#66776f]">Through<input type="date" aria-label="Date through" data-testid="filter-to-date" value={to} onChange={e => { setTo(e.target.value); setPage(1); }} className="h-10 rounded-xl border border-[#dfe8e0] bg-white px-3 text-[12px] text-ink outline-none focus:border-leaf/60" /></label>
          <label className="grid gap-1.5 text-[10px] font-semibold text-[#66776f]">Minimum amount<input type="number" min="0" aria-label="Minimum amount" data-testid="filter-min-amount" value={minAmount} onChange={e => { setMinAmount(e.target.value); setPage(1); }} placeholder="R 0.00" className="h-10 rounded-xl border border-[#dfe8e0] bg-white px-3 text-[12px] text-ink outline-none focus:border-leaf/60" /></label>
          <label className="grid gap-1.5 text-[10px] font-semibold text-[#66776f]">Maximum amount<input type="number" min="0" aria-label="Maximum amount" data-testid="filter-max-amount" value={maxAmount} onChange={e => { setMaxAmount(e.target.value); setPage(1); }} placeholder="No limit" className="h-10 rounded-xl border border-[#dfe8e0] bg-white px-3 text-[12px] text-ink outline-none focus:border-leaf/60" /></label>
           <div className="flex items-end"><Button kind="quiet" data-testid="button-clear-filters" onClick={resetFilters} disabled={!hasFilters} className="px-2">Clear all filters <X size={14} /></Button></div>
        </div>}
      </section>
      {transactions.isLoading ? <TransactionSkeleton /> : transactions.isError ? <ErrorState retry={() => transactions.refetch()} /> : <section className="overflow-hidden rounded-[22px] border border-[#e0e9e2] bg-white">
        <div className="hidden grid-cols-[1.6fr_1fr_.85fr_.75fr_100px] gap-3 border-b border-[#edf1ed] bg-[#f9fbf9] px-6 py-3 text-[9px] font-bold uppercase tracking-[.12em] text-[#89968f] md:grid"><span>What it was</span><span>Category</span><span>Date</span><span className="text-right">Amount</span><span /></div>
        {data && data.items.length ? <div className="divide-y divide-[#edf1ed]">{data.items.map(item => {
          const CategoryIcon = iconForCategory(item.categoryName);
          return <div key={item.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-4 py-3 transition hover:bg-[#fafcf9] sm:px-6 md:grid-cols-[1.5fr_1fr_.72fr_.85fr_84px] md:gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${item.type === 'income' ? 'bg-[#e7f5ea] text-leaf' : 'bg-[#f1f4f1] text-[#72827a]'}`}><CategoryIcon size={15} /></span>
              <div className="min-w-0 flex-1"><p className="truncate text-[12px] font-semibold text-ink">{item.description}</p><p className="mt-0.5 truncate text-[10px] text-[#89968f] md:hidden">{item.categoryName} <span className="px-0.5">·</span> {shortDate(item.transactionDate)}</p><p className="mt-0.5 hidden truncate text-[10px] text-[#89968f] md:block">{item.merchant || 'Personal'}</p></div>
              <span className={`font-data shrink-0 text-[10px] font-bold md:hidden ${item.type === 'income' ? 'text-leaf' : 'text-ink'}`}>{item.type === 'income' ? '+' : '−'}{money(item.amount)}</span>
            </div>
            <span className="hidden truncate text-[11px] text-[#64746d] md:block">{item.categoryName}</span>
            <span className="hidden text-[11px] text-[#78877f] md:block">{shortDate(item.transactionDate)}</span>
            <span className={`hidden text-right font-data text-[11px] font-bold md:block ${item.type === 'income' ? 'text-leaf' : 'text-ink'}`}>{item.type === 'income' ? '+' : '−'}{money(item.amount)}</span>
            <div className="flex justify-end gap-0.5"><button aria-label={`Edit ${item.description}`} data-testid={`button-edit-${item.id}`} onClick={() => setModal({ open: true, item })} className="grid h-8 w-8 place-items-center rounded-lg text-[#809088] transition hover:bg-[#e8f4eb] hover:text-leaf"><Pencil size={14} /></button><button aria-label={`Delete ${item.description}`} data-testid={`button-delete-${item.id}`} onClick={() => { setDeleting(item); setDeleteError(''); }} className="grid h-8 w-8 place-items-center rounded-lg text-[#809088] transition hover:bg-[#fbecee] hover:text-[#b43e49]"><Trash2 size={14} /></button></div>
          </div>;
        })}</div> : <TransactionRows items={[]} />}
        {data && data.items.length > 0 && <div className="flex flex-col gap-3 border-t border-[#edf1ed] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3"><p className="text-[10px] text-[#819087]">Rows per page</p><select aria-label="Rows per page" data-testid="select-page-size" value={pageSize} onChange={e => { setPageSize(Number(e.target.value)); setPage(1); }} className="h-8 rounded-lg border border-[#dfe8e0] bg-white px-2 text-[11px] text-ink outline-none"><option value={20}>20</option><option value={50}>50</option><option value={100}>100</option></select><span className="text-[10px] text-[#819087]">{data.total ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, data.total)} of {data.total}</span></div>
          <div className="flex items-center gap-2 self-end sm:self-auto"><Button kind="outline" aria-label="Previous page" data-testid="button-previous-page" disabled={page <= 1} onClick={() => setPage(value => Math.max(1, value - 1))} className="h-8 min-h-8 px-2.5"><ChevronLeft size={15} /> <span className="hidden sm:inline">Previous</span></Button><span className="px-1 text-[10px] text-[#77867e]">Page <strong className="text-ink">{page}</strong> of {totalPages}</span><Button kind="outline" aria-label="Next page" data-testid="button-next-page" disabled={page >= totalPages} onClick={() => setPage(value => Math.min(totalPages, value + 1))} className="h-8 min-h-8 px-2.5"><span className="hidden sm:inline">Next</span><ChevronRight size={15} /></Button></div>
        </div>}
      </section>}
      <p className="flex items-center justify-center gap-2 py-2 text-[10px] text-[#8a9891]"><ShieldCheck size={13} className="text-leaf" /> Your financial details stay private.</p>
    </div>
    {modal.open && <TransactionModal categories={categories.data || []} transaction={modal.item} onClose={() => setModal({ open: false })} />}
    {deleting && <ConfirmDelete item={deleting} pending={remove.isPending} error={deleteError} onCancel={() => setDeleting(null)} onConfirm={() => remove.mutate({ id: deleting.id }, { onSuccess: () => { queryClient.invalidateQueries({ queryKey: getListTransactionsQueryKey() }); queryClient.invalidateQueries({ queryKey: getGetDashboardSummaryQueryKey() }); setDeleting(null); }, onError: () => setDeleteError('That entry could not be removed just now. Please try again.') })} />}
  </AppShell>;
}

function TransactionSkeleton() {
  return <div className="animate-pulse overflow-hidden rounded-[22px] border border-[#e0e9e2] bg-white" aria-label="Loading transactions"><div className="h-11 bg-[#f8fbf8]" />{[1,2,3,4,5].map(n => <div key={n} className="flex items-center gap-4 border-t border-[#edf1ed] px-5 py-4"><div className="h-9 w-9 rounded-xl bg-[#e6eee7]" /><div className="flex-1"><div className="h-3 w-36 rounded bg-[#e6eee7]" /><div className="mt-2 h-2.5 w-24 rounded bg-[#eef3ee]" /></div><div className="h-3 w-20 rounded bg-[#e6eee7]" /></div>)}</div>;
}

type TransactionDraft = {
  description: string; amount: string; type: 'income' | 'expense'; categoryId: string;
  transactionDate: string; merchant: string; notes: string;
};
const transactionDraftSchema = z.object({
  description: z.string().trim().min(1, 'Add a description.').max(120),
  amount: z.string().trim().min(1, 'Enter an amount greater than zero.').refine(
    (value) => Number.isFinite(Number(value)) && Number(value) > 0,
    'Enter an amount greater than zero.',
  ),
  type: z.enum(['income', 'expense']),
  categoryId: z.string().min(1, 'Choose a category.'),
  transactionDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Choose a date.'),
  merchant: z.string().max(120),
  notes: z.string().max(500),
});
function todayInSouthAfrica() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Johannesburg',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}
function transactionDraftFrom(transaction?: Transaction): TransactionDraft {
  return transaction ? {
    description: transaction.description, amount: String(transaction.amount), type: transaction.type,
    categoryId: transaction.categoryId, transactionDate: transaction.transactionDate.slice(0, 10),
    merchant: transaction.merchant || '', notes: transaction.notes || '',
  } : { description: '', amount: '', type: 'expense', categoryId: '', transactionDate: todayInSouthAfrica(), merchant: '', notes: '' };
}
function TransactionModal({ categories, transaction, onClose }: { categories: Category[]; transaction?: Transaction; onClose: () => void }) {
  const form = useForm<TransactionDraft>({
    resolver: zodResolver(transactionDraftSchema),
    defaultValues: transactionDraftFrom(transaction),
  });
  const [error, setError] = useState('');
  const create = useCreateTransaction({ request: { credentials: 'include' } });
  const update = useUpdateTransaction({ request: { credentials: 'include' } });
  const pending = create.isPending || update.isPending;
  const type = form.watch('type');
  const filteredCategories = categories.filter(category => category.type === type);
  useEffect(() => {
    form.reset(transactionDraftFrom(transaction));
    setError('');
  }, [form, transaction?.id]);
  const onTypeChange = (value: 'income' | 'expense') => {
    form.setValue('type', value, { shouldValidate: true });
    form.setValue('categoryId', categories.find(cat => cat.type === value)?.id || '', { shouldValidate: true });
  };
  const submit = (draft: TransactionDraft) => {
    const payload: TransactionInput = {
      description: draft.description.trim(), amount: Number(draft.amount), type: draft.type,
      categoryId: draft.categoryId, transactionDate: draft.transactionDate,
      merchant: draft.merchant.trim() || null, notes: draft.notes.trim() || null,
    };
    const done = () => {
      queryClient.invalidateQueries({ queryKey: getListTransactionsQueryKey() });
      queryClient.invalidateQueries({ queryKey: getGetDashboardSummaryQueryKey() });
      queryClient.invalidateQueries({ queryKey: getListCategoriesQueryKey() });
      onClose();
    };
    if (transaction) update.mutate({ id: transaction.id, data: payload }, { onSuccess: done, onError: () => setError('We could not save that change. Check your connection and try again.') });
    else create.mutate({ data: payload }, { onSuccess: done, onError: () => setError('We could not save that entry. Check your connection and try again.') });
  };
  return <div className="fixed inset-0 z-[70] flex items-end justify-center bg-[#13263c]/45 p-0 backdrop-blur-[3px] sm:items-center sm:p-5" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
    <section role="dialog" aria-modal="true" aria-labelledby="transaction-dialog-title" className="page-in max-h-[92dvh] w-full overflow-y-auto rounded-t-[26px] border border-[#e1eae2] bg-[#fffefa] p-5 shadow-[0_28px_90px_-25px_rgba(21,42,67,.35)] sm:max-w-[520px] sm:rounded-[26px] sm:p-7">
      <div className="flex items-start justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[.14em] text-leaf">{transaction ? 'Keep the details current' : 'A moment for your money'}</p><h2 id="transaction-dialog-title" className="font-display mt-1 text-[23px] font-extrabold tracking-[-.05em] text-ink">{transaction ? 'Edit transaction' : 'Add a transaction'}</h2><p className="mt-1 text-[12px] text-[#77867f]">Just the essentials. You can add the context later.</p></div><button aria-label="Close dialog" data-testid="button-close-transaction-dialog" onClick={onClose} className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-[#77867f] hover:bg-mist hover:text-ink"><X size={18} /></button></div>
      <Form {...form}>
      <form onSubmit={form.handleSubmit(submit)} className="mt-6 space-y-4">
        <div className="grid grid-cols-2 rounded-xl bg-[#eef4ef] p-1">
          {(['expense', 'income'] as const).map(value => <button type="button" key={value} aria-pressed={type === value} data-testid={`button-type-${value}`} onClick={() => onTypeChange(value)} className={`flex min-h-10 items-center justify-center gap-2 rounded-[9px] text-[12px] font-semibold capitalize transition ${type === value ? 'bg-white text-ink shadow-sm' : 'text-[#75847d] hover:text-ink'}`}>{value === 'expense' ? <ArrowUpRight size={15} /> : <ArrowDownLeft size={15} />}{value}</button>)}
        </div>
        <label className="grid gap-1.5 text-[11px] font-semibold text-[#52645c]">Description<input autoFocus required maxLength={120} data-testid="input-transaction-description" {...form.register('description')} placeholder={type === 'expense' ? 'What did you spend on?' : 'Where did the money come from?'} className="h-11 rounded-xl border border-[#dfe8e0] bg-white px-3.5 text-[13px] text-ink outline-none placeholder:text-[#9ca9a2] focus:border-leaf/60 focus:ring-4 focus:ring-[#dff2e4]" /></label>
        <div className="grid grid-cols-2 gap-3">
          <label className="grid gap-1.5 text-[11px] font-semibold text-[#52645c]">Amount (ZAR)<div className="relative"><span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[12px] text-[#77867f]">R</span><input type="number" required min="0.01" step="0.01" inputMode="decimal" data-testid="input-transaction-amount" {...form.register('amount')} placeholder="0.00" className="h-11 w-full rounded-xl border border-[#dfe8e0] bg-white pl-8 pr-3 text-[13px] text-ink outline-none placeholder:text-[#9ca9a2] focus:border-leaf/60 focus:ring-4 focus:ring-[#dff2e4]" /></div></label>
          <label className="grid gap-1.5 text-[11px] font-semibold text-[#52645c]">Date<input required type="date" data-testid="input-transaction-date" {...form.register('transactionDate')} className="h-11 rounded-xl border border-[#dfe8e0] bg-white px-3 text-[12px] text-ink outline-none focus:border-leaf/60 focus:ring-4 focus:ring-[#dff2e4]" /></label>
        </div>
        <label className="grid gap-1.5 text-[11px] font-semibold text-[#52645c]">Category<select required data-testid="select-transaction-category" {...form.register('categoryId')} className="h-11 rounded-xl border border-[#dfe8e0] bg-white px-3.5 text-[12px] text-ink outline-none focus:border-leaf/60 focus:ring-4 focus:ring-[#dff2e4]"><option value="">Choose a category</option>{filteredCategories.map(category => <option key={category.id} value={category.id}>{category.name}</option>)}</select>{!filteredCategories.length && <span className="text-[10px] font-normal text-[#a66e37]">No {type} categories are available yet.</span>}</label>
        <label className="grid gap-1.5 text-[11px] font-semibold text-[#52645c]">Merchant <span className="font-normal text-[#89968f]">Optional</span><input maxLength={120} data-testid="input-transaction-merchant" {...form.register('merchant')} placeholder="Where did it happen?" className="h-11 rounded-xl border border-[#dfe8e0] bg-white px-3.5 text-[12px] text-ink outline-none placeholder:text-[#9ca9a2] focus:border-leaf/60 focus:ring-4 focus:ring-[#dff2e4]" /></label>
        <label className="grid gap-1.5 text-[11px] font-semibold text-[#52645c]">A note for later <span className="font-normal text-[#89968f]">Optional</span><textarea maxLength={500} rows={2} data-testid="input-transaction-notes" {...form.register('notes')} placeholder="Anything worth remembering?" className="resize-none rounded-xl border border-[#dfe8e0] bg-white px-3.5 py-3 text-[12px] text-ink outline-none placeholder:text-[#9ca9a2] focus:border-leaf/60 focus:ring-4 focus:ring-[#dff2e4]" /></label>
        {(error || Object.values(form.formState.errors)[0]?.message) && <p role="alert" data-testid="status-transaction-error" className="rounded-xl bg-[#fff0ef] px-3 py-2.5 text-[11px] text-[#a83c40]">{error || Object.values(form.formState.errors)[0]?.message}</p>}
        <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end"><Button kind="quiet" type="button" onClick={onClose}>Cancel</Button><Button type="submit" disabled={pending} data-testid="button-save-transaction" className="min-w-[145px]">{pending ? 'Saving…' : transaction ? 'Save changes' : 'Save transaction'} {!pending && <ArrowRight size={15} />}</Button></div>
      </form>
      </Form>
    </section>
  </div>;
}

function ConfirmDelete({ item, pending, error, onCancel, onConfirm }: { item: Transaction; pending: boolean; error: string; onCancel: () => void; onConfirm: () => void }) {
  return <div className="fixed inset-0 z-[75] grid place-items-center bg-[#13263c]/45 p-4 backdrop-blur-[3px]">
    <section role="alertdialog" aria-modal="true" aria-labelledby="delete-title" className="page-in w-full max-w-[420px] rounded-[24px] border border-[#e1eae2] bg-[#fffefa] p-6 shadow-[0_28px_90px_-25px_rgba(21,42,67,.35)]">
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#fbecee] text-[#b43e49]"><Trash2 size={18} /></span>
      <h2 id="delete-title" className="font-display mt-4 text-[20px] font-extrabold tracking-[-.04em] text-ink">Remove this entry?</h2>
      <p className="mt-2 text-[12px] leading-5 text-[#718078]"><strong className="text-ink">{item.description}</strong> will be removed from your records. This won't change anything at your bank.</p>
      {error && <p role="alert" className="mt-3 text-[11px] text-[#a83c40]">{error}</p>}
      <div className="mt-6 flex justify-end gap-2"><Button kind="quiet" onClick={onCancel} disabled={pending}>Keep it</Button><Button onClick={onConfirm} disabled={pending} className="bg-[#b43e49] hover:bg-[#9e333e]">{pending ? 'Removing…' : 'Remove entry'}</Button></div>
    </section>
  </div>;
}

function NotFound() {
  return <main className="grid min-h-[100dvh] place-items-center bg-[#f4f8f4] px-5 text-center"><div><span className="font-data text-[12px] font-bold tracking-[.15em] text-leaf">404 · NOT FOUND</span><h1 className="font-display mt-3 text-3xl font-extrabold tracking-[-.05em] text-ink">This page took a wrong turn.</h1><p className="mt-2 text-[13px] text-[#72827b]">Let's get you back to a clearer view.</p><Link href="/" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-leaf px-5 py-3 text-[12px] font-semibold text-white"><House size={15} /> Back to FinTrac</Link></div></main>;
}

function App() {
  return <WouterRouter base={basePath}><ClerkProviderWithRoutes /></WouterRouter>;
}

export default App;
