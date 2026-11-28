import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Headphones,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Ticket,
  Users
} from 'lucide-react';

const features = [
  { icon: Ticket, title: 'Raise Support Tickets', text: 'Describe an issue and send it to the support team in a few simple steps.' },
  { icon: Clock3, title: 'Track Ticket Status', text: 'See when a ticket is pending, in progress, resolved or closed.' },
  { icon: ClipboardCheck, title: 'View Previous Tickets', text: 'Find your earlier requests and keep an organized support history.' },
  { icon: Headphones, title: 'Get Support Updates', text: 'Receive clear updates and responses from authorized support agents.' },
  { icon: Users, title: 'Manage Customer Requests', text: 'Support agents can review, assign and resolve customer requests.' },
  { icon: LockKeyhole, title: 'Secure Account Access', text: 'Role-based login keeps customer and support areas properly protected.' }
];

const steps = [
  { number: '01', title: 'Register or Login', text: 'Create a customer account or sign in securely.' },
  { number: '02', title: 'Raise a Support Ticket', text: 'Choose a category and explain the issue clearly.' },
  { number: '03', title: 'Track and Receive Support', text: 'Follow progress until the team resolves your request.' }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-sm font-bold text-white shadow-sm">CR</span>
            <span className="font-bold tracking-tight text-slate-900">Customer Registry</span>
          </Link>
          <div className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
            <a href="#about" className="hover:text-blue-700">About</a>
            <a href="#features" className="hover:text-blue-700">Features</a>
            <a href="#how-it-works" className="hover:text-blue-700">How It Works</a>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/login" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">Login</Link>
            <Link to="/register" className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-800">Register</Link>
          </div>
        </nav>
      </header>

      <main>
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                <ShieldCheck size={14} /> Simple, secure support management
              </div>
              <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Customer Registry – Raise, Track and Manage Your Support Tickets
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                Facing a problem? Don&apos;t worry! Customer Registry helps you report issues, follow your support requests and stay updated until the problem is resolved.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/register" className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3.5 font-bold text-white shadow-lg shadow-blue-200 hover:bg-blue-800">
                  Raise a Ticket <ArrowRight size={18} />
                </Link>
                <a href="#features" className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-5 py-3.5 font-bold text-slate-700 hover:border-blue-300 hover:text-blue-700">Learn More</a>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-slate-600">
                {['Easy to use', 'Clear status updates', 'Secure access'].map((item) => (
                  <span key={item} className="flex items-center gap-2"><CheckCircle2 size={17} className="text-emerald-500" />{item}</span>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-8 rounded-full bg-blue-100/70 blur-3xl" />
              <div className="relative rounded-[2rem] border border-blue-100 bg-white p-5 shadow-2xl shadow-blue-900/10">
                <div className="rounded-[1.4rem] bg-slate-950 p-5 text-white">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-400">Support overview</p>
                      <p className="mt-1 font-bold">My tickets</p>
                    </div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600"><Headphones size={20} /></span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[['08', 'Total'], ['03', 'Pending'], ['05', 'Resolved']].map(([value, label]) => (
                      <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-3">
                        <p className="text-xl font-bold">{value}</p>
                        <p className="mt-1 text-[11px] text-slate-400">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-3 p-2 pt-5">
                  {[
                    ['Network connection issue', 'In Progress', 'bg-purple-100 text-purple-700'],
                    ['Unable to update profile', 'Resolved', 'bg-emerald-100 text-emerald-700']
                  ].map(([title, status, colors]) => (
                    <div key={title} className="flex items-center justify-between rounded-xl border border-slate-100 p-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><Ticket size={17} /></span>
                        <div><p className="text-sm font-bold text-slate-800">{title}</p><p className="mt-0.5 text-xs text-slate-400">Customer request</p></div>
                      </div>
                      <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${colors}`}>{status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Platform features</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Everything needed to manage support clearly</h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Icon size={22} /></span>
                <h3 className="mt-5 font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="bg-slate-950 py-20 text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-blue-400">About Customer Registry</p>
              <h2 className="mt-3 max-w-xl text-3xl font-extrabold sm:text-4xl">One organized place for every customer issue</h2>
              <p className="mt-5 max-w-xl leading-7 text-slate-300">
                Customer Registry gives customers a simple way to report problems and gives support teams one place to review requests, respond, and resolve them.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6"><Users className="text-blue-400" /><h3 className="mt-4 font-bold">For customers</h3><p className="mt-2 text-sm leading-6 text-slate-300">Raise issues, review your ticket history and understand the latest status.</p></div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6"><Headphones className="text-blue-400" /><h3 className="mt-4 font-bold">For support agents</h3><p className="mt-2 text-sm leading-6 text-slate-300">Review requests, add responses and keep the resolution process moving.</p></div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="text-center"><p className="text-sm font-bold uppercase tracking-widest text-blue-700">How it works</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Get support in three easy steps</h2></div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <article key={step.number} className="relative rounded-2xl border border-slate-200 p-6">
                {index < steps.length - 1 && <ArrowRight className="absolute -right-4 top-1/2 hidden -translate-y-1/2 text-blue-300 md:block" />}
                <span className="text-3xl font-extrabold text-blue-100">{step.number}</span>
                <h3 className="mt-4 font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-slate-500 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2 font-bold text-slate-700"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-xs text-white">CR</span>Customer Registry</div>
          <p>© 2026 Customer Registry. Secure support for every customer.</p>
        </div>
      </footer>
    </div>
  );
}
