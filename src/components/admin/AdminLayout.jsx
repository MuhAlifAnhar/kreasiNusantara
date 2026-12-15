import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Store,
  Layers,
  FileText,
  ExternalLink,
  LogOut,
  Compass,
  Menu,
  X,
  UserCheck,
  ShoppingBag,
  BarChart3,
  BookOpen,
  Star,
  FolderKanban,
} from 'lucide-react';
import { getAdminSession, logoutAdmin } from '../../utils/adminAuth';
import { useApp } from '../../context/AppContext';

const ADMIN_GROUPS = [
  {
    title: 'MAIN',
    items: [
      { to: '/admin/dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
      { to: '/admin/insights', label: 'Insight Ekraf', icon: BarChart3 },
    ],
  },
  {
    title: 'CATALOG',
    items: [
      { to: '/admin/products', label: 'Manajemen Produk', icon: Package },
      { to: '/admin/creators', label: 'Manajemen Kreator', icon: Store },
      { to: '/admin/categories', label: 'Manajemen Kategori', icon: Layers },
      { to: '/admin/collections', label: 'Manajemen Koleksi', icon: FolderKanban },
    ],
  },
  {
    title: 'CONTENT',
    items: [
      { to: '/admin/articles', label: 'Manajemen Artikel', icon: FileText },
      { to: '/admin/stories', label: 'Cerita Budaya', icon: BookOpen },
    ],
  },
  {
    title: 'COMMUNITY',
    items: [{ to: '/admin/reviews', label: 'Manajemen Ulasan', icon: Star }],
  },
  {
    title: 'TRANSACTION',
    items: [{ to: '/admin/orders', label: 'Manajemen Pesanan', icon: ShoppingBag }],
  },
];

export default function AdminLayout({ title, subtitle, actions, children }) {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [session, setSession] = useState(() => getAdminSession());

  useEffect(() => {
    const current = getAdminSession();
    if (!current) {
      navigate('/admin/login', { replace: true });
    } else {
      setSession(current);
    }
  }, [navigate]);

  const handleLogout = () => {
    logoutAdmin();
    showToast('Anda telah keluar dari Admin Dashboard', 'info');
    navigate('/admin/login', { replace: true });
  };

  if (!session) return null;

  return (
    <div className="flex min-h-screen bg-[#F7F4EC] text-[#242722]">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#242722]/40 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#242722]/10 bg-[#123B2A] text-[#F7F4EC] transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#F7F4EC]/10 px-5 py-5">
          <Link to="/admin/dashboard" className="flex items-center gap-2.5">
            <img
              src="./images/logo.png"
              alt="Logo Kreasi Nusantara"
              className="h-9 w-9 rounded-lg bg-white/95 p-0.5 object-contain"
            />
            <div className="leading-none">
              <p className="font-display text-base font-bold tracking-tight">
                KREASI NUSANTARA
              </p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-[#C9A96E]">
                Admin Studio
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-[#F7F4EC]/70 hover:bg-white/10 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-5">
          {ADMIN_GROUPS.map((group) => (
            <div key={group.title}>
              <p className="px-3.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#C9A96E]/75">
                {group.title}
              </p>
              <div className="mt-1.5 space-y-1">
                {group.items.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium transition ${
                        isActive
                          ? 'bg-[#C9A96E] text-[#123B2A] font-semibold shadow-sm'
                          : 'text-[#F7F4EC]/80 hover:bg-white/10 hover:text-white'
                      }`
                    }
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-[#F7F4EC]/10 p-3 space-y-1">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#F7F4EC]/80 transition hover:bg-white/10 hover:text-white"
          >
            <ExternalLink className="h-4 w-4 shrink-0 text-[#C9A96E]" />
            <span>Kembali ke Website</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#F7F4EC]/80 transition hover:bg-[#C66B45]/25 hover:text-white"
          >
            <LogOut className="h-4 w-4 shrink-0 text-[#C66B45]" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#242722]/10 bg-[#F7F4EC]/95 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-[#242722]/15 bg-white p-2 text-[#242722] lg:hidden"
              aria-label="Buka sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-xl font-bold text-[#123B2A] sm:text-2xl">
                {title}
              </h1>
              {subtitle && (
                <p className="text-xs text-[#242722]/65 sm:text-sm">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {actions}
            <div className="hidden items-center gap-2.5 rounded-xl border border-[#242722]/10 bg-white px-3 py-1.5 sm:flex">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#123B2A] text-[#C9A96E]">
                <UserCheck className="h-4 w-4" />
              </div>
              <div className="text-left leading-tight">
                <p className="text-xs font-semibold text-[#123B2A]">{session.name}</p>
                <p className="text-[10px] text-[#242722]/60">{session.email}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
