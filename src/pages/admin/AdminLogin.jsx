import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, Eye, EyeOff, Lock, Mail, AlertCircle, ArrowLeft } from 'lucide-react';
import { loginAdmin, getAdminSession, DEMO_ADMIN } from '../../utils/adminAuth';
import { useApp } from '../../context/AppContext';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { showToast } = useApp();

  const [email, setEmail] = useState(DEMO_ADMIN.email);
  const [password, setPassword] = useState('kreasi123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (getAdminSession()) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const result = loginAdmin(email, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    showToast('Login berhasil! Selamat datang di Admin Studio.');
    navigate('/admin/dashboard', { replace: true });
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-[#F7F4EC] px-4 py-12 sm:px-6 lg:px-8 animate-fade-in">
      <div className="mx-auto w-full max-w-md">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-[#123B2A] hover:text-[#C66B45]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda</span>
        </Link>

        <div className="rounded-3xl border border-[#242722]/10 bg-white p-8 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123B2A] text-[#C9A96E]">
              <Compass className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-[#123B2A]">
                Admin Studio
              </h1>
              <p className="text-xs text-[#242722]/65">
                KREASI NUSANTARA — Panel Pengelola
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-[#C9A96E]/40 bg-[#EDE7D9]/50 p-3.5 text-xs leading-relaxed text-[#242722]/80">
            <strong>Mode Demonstrasi Frontend:</strong> Autentikasi ini
            menggunakan sesi sementara browser (<code>LocalStorage</code>) tanpa
            backend/database dan tidak ditujukan untuk produksi.
          </div>

          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#C66B45]/40 bg-[#C66B45]/10 px-3.5 py-2.5 text-xs font-medium text-[#A85532]">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold uppercase tracking-wider text-[#242722]/70"
              >
                Email
              </label>
              <div className="relative mt-1.5">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#242722]/45" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@kreasinusantara.id"
                  className="w-full rounded-xl border border-[#242722]/15 bg-[#F7F4EC]/50 py-2.5 pl-10 pr-4 text-sm text-[#242722] focus:border-[#123B2A] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-wider text-[#242722]/70"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#242722]/45" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full rounded-xl border border-[#242722]/15 bg-[#F7F4EC]/50 py-2.5 pl-10 pr-10 text-sm text-[#242722] focus:border-[#123B2A] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#242722]/50 hover:text-[#123B2A]"
                  aria-label={showPassword ? 'Sembunyikan password' : 'Lihat password'}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-xl bg-[#123B2A] py-3 text-sm font-semibold text-[#F7F4EC] shadow-sm transition hover:bg-[#1B523B]"
            >
              Masuk ke Dashboard
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
