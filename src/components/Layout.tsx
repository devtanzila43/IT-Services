import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
interface LayoutProps {
  children: React.ReactNode;
}
export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-slate-50 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>);

}