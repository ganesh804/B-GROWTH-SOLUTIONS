'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Briefcase,
  Inbox,
  Settings,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Search,
  CheckSquare,
  SlidersHorizontal,
  ChevronDown,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Globe,
} from 'lucide-react';
import { AdminTokenPayload } from '@/lib/auth';

interface SubItem {
  title: string;
  href: string;
}

interface SidebarSection {
  id: string;
  title: string;
  href?: string;
  icon: React.ComponentType<{ className?: string }>;
  children?: SubItem[];
}

const sidebarSections: SidebarSection[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    href: '/admin',
    icon: LayoutDashboard,
  },
  {
    id: 'website',
    title: 'Website CMS',
    icon: Globe,
    children: [
      { title: 'Projects & Works', href: '/admin/portfolio' },
      { title: 'Images & Media', href: '/admin/media' },
      { title: 'Content & Names', href: '/admin/pages' },
      { title: 'Services', href: '/admin/services' },
      { title: 'Team Members', href: '/admin/team' },
      { title: 'Client Reviews', href: '/admin/testimonials' },
      { title: 'Blog & Articles', href: '/admin/blog' },
      { title: 'FAQs Manager', href: '/admin/faqs' },
    ],
  },
  {
    id: 'crm',
    title: 'CRM',
    icon: Inbox,
    children: [
      { title: 'Leads & Inquiries', href: '/admin/inquiries' },
      { title: 'Deals Pipeline', href: '/admin/deals' },
      { title: 'Clients & Logos', href: '/admin/clients' },
      { title: 'Subscribers', href: '/admin/subscribers' },
    ],
  },
  {
    id: 'operations',
    title: 'Operations',
    icon: CheckSquare,
    children: [
      { title: 'Tasks Board', href: '/admin/tasks' },
      { title: 'Timesheets', href: '/admin/timesheets' },
      { title: 'Invoices', href: '/admin/invoices' },
      { title: 'Contracts', href: '/admin/contracts' },
    ],
  },
  {
    id: 'portals',
    title: 'Client Portals',
    icon: ShieldCheck,
    children: [
      { title: 'Manage Portals', href: '/admin/portals' },
      { title: 'Access Logs', href: '/admin/portals/logs' },
    ],
  },
  {
    id: 'management',
    title: 'Management',
    icon: SlidersHorizontal,
    children: [
      { title: 'Pricing Plans', href: '/admin/pricing' },
      { title: 'Users & Roles', href: '/admin/users' },
      { title: 'Diagnostics', href: '/admin/audit' },
    ],
  },
];

const quickCommands = [
  { title: 'Create Temporary Client Portal', href: '/admin/portals', category: 'Client Portals' },
  { title: 'Add New Website Project', href: '/admin/portfolio/new', category: 'Website CMS' },
  { title: 'Upload Images & Media', href: '/admin/media', category: 'Website CMS' },
  { title: 'Edit Website Pages & Names', href: '/admin/pages', category: 'Website CMS' },
  { title: 'Open CRM Deals Pipeline', href: '/admin/deals', category: 'CRM' },
  { title: 'Manage Team Tasks', href: '/admin/tasks', category: 'Operations' },
  { title: 'Log Timesheet Hours', href: '/admin/timesheets', category: 'Operations' },
  { title: 'View Portal Access Logs', href: '/admin/portals/logs', category: 'Client Portals' },
];

export default function AdminShell({
  user,
  children,
}: {
  user: AdminTokenPayload;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Auto-open only the section matching current route
  const activeSectionId = useMemo(() => {
    for (const sec of sidebarSections) {
      if (sec.href === pathname) return sec.id;
      if (sec.children?.some((c) => pathname === c.href || pathname?.startsWith(c.href + '/'))) {
        return sec.id;
      }
    }
    return '';
  }, [pathname]);

  const [openSection, setOpenSection] = useState<string>(activeSectionId);

  useEffect(() => {
    if (activeSectionId) setOpenSection(activeSectionId);
  }, [activeSectionId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const allLeafItems = useMemo(() => {
    const items: { title: string; href: string; category: string }[] = [];
    for (const sec of sidebarSections) {
      if (sec.href) items.push({ title: sec.title, href: sec.href, category: 'Overview' });
      if (sec.children) {
        for (const c of sec.children) {
          items.push({ title: c.title, href: c.href, category: sec.title });
        }
      }
    }
    items.push({ title: 'Site Settings', href: '/admin/settings', category: 'Management' });
    return items;
  }, []);

  const filteredSearch = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const combined = [...quickCommands, ...allLeafItems];
    if (!q) return combined.slice(0, 8);
    return combined.filter(
      (item) => item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
    );
  }, [searchQuery, allLeafItems]);

  if (pathname === '/admin/login' || pathname === '/admin/forgot-password') {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      router.push('/admin/login');
      router.refresh();
    } catch {
      // ignore
    }
  };

  const currentPage =
    allLeafItems.find((i) => i.href === pathname)?.title ||
    (pathname?.startsWith('/admin/portfolio') ? 'Projects & Works' : 'Dashboard');

  const renderSidebarNav = (isMobile = false) => (
    <div className="space-y-1.5">
      {sidebarSections.map((sec) => {
        const Icon = sec.icon;
        const isDirectActive = sec.href === pathname;
        const hasActiveChild = sec.children?.some(
          (c) => pathname === c.href || pathname?.startsWith(c.href + '/')
        );
        const isExpanded = openSection === sec.id;

        if (sec.href) {
          return (
            <Link
              key={sec.id}
              href={sec.href}
              onClick={() => isMobile && setSidebarOpen(false)}
              title={collapsed && !isMobile ? sec.title : undefined}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-full text-[13px] transition-all ${
                isDirectActive
                  ? 'bg-[#EEF4FF] text-[#1853CF] font-semibold'
                  : 'text-slate-600 font-medium hover:text-[#0B1420] hover:bg-slate-50'
              } ${collapsed && !isMobile ? 'justify-center px-0' : ''}`}
            >
              <Icon className={`w-4 h-4 flex-shrink-0 ${isDirectActive ? 'text-[#1853CF]' : 'text-slate-400'}`} />
              {(!collapsed || isMobile) && <span>{sec.title}</span>}
            </Link>
          );
        }

        return (
          <div key={sec.id} className="space-y-1">
            <button
              type="button"
              onClick={() => {
                if (collapsed && !isMobile) {
                  setCollapsed(false);
                  setOpenSection(sec.id);
                } else {
                  setOpenSection((prev) => (prev === sec.id ? '' : sec.id));
                }
              }}
              title={collapsed && !isMobile ? sec.title : undefined}
              className={`w-full flex items-center justify-between px-4 py-2.5 rounded-full text-[13px] transition-all ${
                hasActiveChild
                  ? 'bg-[#EEF4FF] text-[#1853CF] font-semibold'
                  : 'text-slate-600 font-medium hover:text-[#0B1420] hover:bg-slate-50'
              } ${collapsed && !isMobile ? 'justify-center px-0' : ''}`}
            >
              <span className="flex items-center gap-3">
                <Icon className={`w-4 h-4 flex-shrink-0 ${hasActiveChild ? 'text-[#1853CF]' : 'text-slate-400'}`} />
                {(!collapsed || isMobile) && <span>{sec.title}</span>}
              </span>
              {(!collapsed || isMobile) && (
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isExpanded ? 'rotate-180 text-[#1853CF]' : 'text-slate-400'
                  }`}
                />
              )}
            </button>

            {(!collapsed || isMobile) && isExpanded && sec.children && (
              <div className="ml-5 pl-3.5 border-l border-blue-100 space-y-0.5 py-0.5">
                {sec.children.map((sub) => {
                  const subActive = pathname === sub.href || pathname?.startsWith(sub.href + '/');
                  return (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => isMobile && setSidebarOpen(false)}
                      className={`block px-3 py-1.5 rounded-full text-xs transition-all ${
                        subActive
                          ? 'text-[#1853CF] font-semibold bg-[#F4F8FF]'
                          : 'text-slate-500 font-medium hover:text-[#0B1420] hover:bg-slate-50'
                      }`}
                    >
                      {sub.title}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="h-screen overflow-hidden bg-[#F6F9FF] text-[#0B1420] flex">
      {/* Desktop Sidebar — Clean Salesly-Style White Sidebar */}
      <aside
        className={`hidden lg:flex flex-col justify-between bg-white border-r border-slate-200/75 transition-all duration-300 z-30 sticky top-0 h-screen ${
          collapsed ? 'w-[78px]' : 'w-[248px]'
        }`}
      >
        {/* Top Brand Row */}
        <div className="px-5 pt-6 pb-5 flex items-center justify-between gap-2">
          <Link href="/admin" className="flex items-center gap-2.5 min-w-0">
            <img
              src="/images/bgrowth-icon.jpg"
              alt="B Growth Solutions"
              className="w-9 h-9 rounded-xl object-cover shadow-[0_6px_14px_rgba(24,83,207,0.28)] flex-shrink-0"
            />
            {!collapsed && (
              <span className="text-[14px] font-bold tracking-tight text-[#0B1420] whitespace-nowrap">
                B Growth Solutions
              </span>
            )}
          </Link>
          <button
            onClick={() => setCollapsed((c) => !c)}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="p-1.5 rounded-lg text-slate-400 hover:text-[#1853CF] hover:bg-[#EEF4FF] transition-colors flex-shrink-0"
          >
            {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        </div>

        {/* Clean Accordion Navigation */}
        <nav className="flex-1 overflow-y-auto px-3.5 py-2">
          {renderSidebarNav(false)}
        </nav>

        {/* Bottom Pinned Items (Salesly Style: Settings + Live Site + Logout) */}
        <div className="px-3.5 py-5 border-t border-slate-100 space-y-1">
          <Link
            href="/admin/settings"
            className={`flex items-center gap-3 px-4 py-2.5 rounded-full text-[13px] transition-all ${
              pathname === '/admin/settings'
                ? 'bg-[#EEF4FF] text-[#1853CF] font-semibold'
                : 'text-slate-600 font-medium hover:text-[#0B1420] hover:bg-slate-50'
            } ${collapsed ? 'justify-center px-0' : ''}`}
          >
            <Settings className={`w-4 h-4 flex-shrink-0 ${pathname === '/admin/settings' ? 'text-[#1853CF]' : 'text-slate-400'}`} />
            {!collapsed && <span>Settings</span>}
          </Link>

          <Link
            href="/"
            target="_blank"
            className={`flex items-center gap-3 px-4 py-2.5 rounded-full text-[13px] font-medium text-slate-600 hover:text-[#1853CF] hover:bg-slate-50 transition-all ${
              collapsed ? 'justify-center px-0' : ''
            }`}
          >
            <ExternalLink className="w-4 h-4 text-slate-400 flex-shrink-0" />
            {!collapsed && <span>Live Website</span>}
          </Link>

          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-[13px] font-medium text-rose-600 hover:bg-rose-50 transition-all ${
              collapsed ? 'justify-center px-0' : ''
            }`}
          >
            <LogOut className="w-4 h-4 flex-shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar — Seamless Merged Header with Wide Search */}
        <header className="sticky top-0 z-20 bg-[#F6F9FF]/95 backdrop-blur-md px-4 sm:px-8 pt-6 pb-4 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-white border border-slate-200 text-slate-600"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="font-sans text-xl sm:text-2xl font-bold text-[#0B1420] tracking-tight">
              {currentPage}
            </div>
          </div>

          {/* Wide Inline Search Bar (No Ctrl+K badge) */}
          <div className="hidden md:block relative flex-1 max-w-3xl">
            <div className="flex items-center gap-3 w-full px-5 py-3 rounded-full bg-white border border-slate-200/80 focus-within:border-[#1853CF]/50 focus-within:ring-4 focus-within:ring-[#1853CF]/10 shadow-[0_3px_12px_rgba(15,23,42,0.04)] transition-all">
              <Search className="w-4 h-4 text-[#1853CF] flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setTimeout(() => setSearchOpen(false), 180)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="Search projects, clients, CRM deals, tasks, or portals..."
                className="w-full bg-transparent text-sm font-medium text-[#0B1420] placeholder:text-slate-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Instant Search Dropdown */}
            {searchOpen && (
              <div className="absolute left-0 right-0 mt-2 bg-white rounded-3xl border border-slate-200/80 shadow-[0_20px_50px_rgba(15,23,42,0.12)] overflow-hidden p-2 z-50">
                <div className="max-h-72 overflow-y-auto space-y-0.5">
                  {filteredSearch.map((item, idx) => (
                    <Link
                      key={`${item.href}-${idx}`}
                      href={item.href}
                      onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                      className="flex items-center justify-between px-4 py-2.5 rounded-2xl hover:bg-[#EEF4FF] transition-colors group"
                    >
                      <span className="text-xs font-semibold text-[#0B1420] group-hover:text-[#1853CF]">{item.title}</span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{item.category}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Utilities */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <Link
              href="/admin/inquiries"
              title="Leads & Inquiries"
              className="w-11 h-11 rounded-full bg-white border border-slate-200/80 shadow-[0_2px_8px_rgba(15,23,42,0.03)] flex items-center justify-center text-slate-500 hover:text-[#1853CF] hover:border-[#1853CF]/30 transition-colors"
            >
              <Inbox className="w-4 h-4" />
            </Link>

            <div className="flex items-center gap-3 pl-2.5 pr-4 py-2 rounded-full bg-white border border-slate-200/80 shadow-[0_2px_8px_rgba(15,23,42,0.03)]">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1853CF] to-[#3B76EA] text-white flex items-center justify-center text-xs font-bold">
                {(user.name || 'A').charAt(0).toUpperCase()}
              </div>
              <div className="hidden sm:block text-left leading-tight">
                <div className="text-xs font-semibold text-[#0B1420]">{user.name || 'Admin'}</div>
                <div className="text-[10px] text-slate-400 font-medium">{user.role}</div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs" onClick={() => setSidebarOpen(false)} />
          <div className="relative w-72 bg-white h-full flex flex-col justify-between p-5 z-10 border-r border-slate-200 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/images/bgrowth-icon.jpg"
                    alt="B Growth Solutions"
                    className="w-8 h-8 rounded-xl object-cover flex-shrink-0"
                  />
                  <span className="text-sm font-bold text-[#0B1420]">B Growth Solutions</span>
                </div>
                <button onClick={() => setSidebarOpen(false)} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700">
                  <X className="w-5 h-5" />
                </button>
              </div>
              {renderSidebarNav(true)}
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 space-y-1">
              <Link
                href="/admin/settings"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 rounded-full text-xs font-medium text-slate-600"
              >
                <Settings className="w-4 h-4 text-slate-400" />
                <span>Settings</span>
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-rose-600 bg-rose-50 rounded-full"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Ctrl+K Quick Command Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-slate-900/35 backdrop-blur-xs" onClick={() => setSearchOpen(false)}>
          <div className="w-full max-w-lg bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-100">
              <Search className="w-4 h-4 text-[#1853CF]" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Jump to any section, CRM, Operations, or Portal..."
                className="flex-1 text-sm text-[#0B1420] placeholder:text-slate-400 focus:outline-none"
              />
              <button onClick={() => setSearchOpen(false)} className="text-xs text-slate-400 hover:text-slate-600">
                ESC
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {filteredSearch.map((item, idx) => (
                <Link
                  key={`${item.href}-${idx}`}
                  href={item.href}
                  onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                  className="flex items-center justify-between px-4 py-2.5 rounded-2xl hover:bg-[#EEF4FF] transition-colors group"
                >
                  <span className="text-xs font-semibold text-[#0B1420] group-hover:text-[#1853CF]">{item.title}</span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{item.category}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
