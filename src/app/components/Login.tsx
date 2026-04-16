import { useState } from 'react';

interface LoginProps {
  onLogin: () => void;
  onSwitchToRegister: () => void;
}

export function Login({ onLogin, onSwitchToRegister }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('All fields required');
      return;
    }
    setError('');
    onLogin();
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#0d0f14] relative overflow-hidden">
      {/* Background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,200,120,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,200,120,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

      {/* Glow effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00c878] opacity-5 blur-[100px] rounded-full" />

      <div className="relative w-full max-w-[380px] md:max-w-[420px] mx-4">
        <div className="bg-[#0d0f14] border border-[#1e2230] rounded-2xl p-8 shadow-[0_0_50px_rgba(0,200,120,0.1)]">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-[#00c878] bg-opacity-10 border border-[#00c878] border-opacity-20 rounded-lg mb-4">
              <div className="w-6 h-6 border-2 border-[#00c878] rounded-sm" />
            </div>
            <h1 className="text-2xl font-bold tracking-wider uppercase mb-1 text-[#e8e9ed]">
              Trading Journal
            </h1>
            <p className="text-sm text-[#6b7280] uppercase tracking-wider">Welcome Back</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#6b7280] mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full bg-[#0d0f14] border ${
                  error && !email ? 'border-[#ff3c50]' : 'border-[#1e2230]'
                } rounded-lg px-4 py-3 text-[#e8e9ed] focus:outline-none focus:border-[#00c878] transition-colors`}
                placeholder="trader@example.com"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#6b7280] mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full bg-[#0d0f14] border ${
                  error && !password ? 'border-[#ff3c50]' : 'border-[#1e2230]'
                } rounded-lg px-4 py-3 text-[#e8e9ed] focus:outline-none focus:border-[#00c878] transition-colors`}
                placeholder="••••••••"
              />
            </div>

            {error && (
              <p className="text-xs text-[#ff3c50] uppercase tracking-wider">{error}</p>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#00c878] to-[#00a860] text-[#0d0f14] font-bold py-3 px-4 rounded-lg uppercase tracking-wider hover:shadow-[0_0_20px_rgba(0,200,120,0.3)] transition-all duration-300 hover:scale-[1.02]"
            >
              Login
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center space-y-2">
            <button
              onClick={onSwitchToRegister}
              className="text-xs text-[#6b7280] hover:text-[#00c878] transition-colors uppercase tracking-wider"
            >
              Don't have an account? <span className="text-[#00c878]">Sign up</span>
            </button>
            <div>
              <button className="text-xs text-[#6b7280] hover:text-[#00c878] transition-colors uppercase tracking-wider">
                Forgot Password?
              </button>
            </div>
          </div>
        </div>

        {/* Watermark */}
        <div className="mt-4 text-center">
          <p className="text-[10px] text-[#6b7280] uppercase tracking-wider opacity-50">
            © 2026 Trading Journal
          </p>
        </div>
      </div>
    </div>
  );
}
