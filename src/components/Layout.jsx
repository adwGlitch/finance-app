import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  PlusCircle, 
  History, 
  UserCircle, 
  LogOut,
  Wallet,
  ShieldAlert
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Layout({ children }) {
  const { logout, currentUser } = useAuth();

  const links = [
    { to: "/", icon: LayoutDashboard, label: "Dashboard", end: true },
    { to: "/add", icon: PlusCircle, label: "Add Transaction" },
    { to: "/history", icon: History, label: "History" },
    { to: "/profile", icon: UserCircle, label: "Profile" }
  ];

  return (
    <div className="flex h-screen bg-[var(--theme-bg-main)] overflow-hidden relative transition-colors duration-200">
      {/* Background decoration */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Sidebar */}
      <aside className="w-64 glass-panel m-4 flex flex-col justify-between hidden md:flex relative z-10">
        <div>
          <div className="h-20 flex items-center px-8 border-b border-[var(--theme-border)]">
            <Wallet className="text-primary-500 w-8 h-8 mr-3" />
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-indigo-400">
              SmartSpend
            </span>
          </div>
          <nav className="p-4 space-y-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) => 
                  `flex items-center px-4 py-3 rounded-xl transition-all ${
                    isActive 
                      ? 'bg-primary-500/10 text-primary-400 font-medium' 
                      : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text-main)] hover:bg-[var(--theme-bg-surface)]'
                  }`
                }
              >
                <link.icon className="w-5 h-5 mr-3" />
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-[var(--theme-border)]">
          <div className="mb-4 px-4 text-sm text-[var(--theme-text-muted)] truncate">
            {currentUser?.email}
          </div>
          <button 
            onClick={logout}
            className="flex items-center w-full px-4 py-3 text-[var(--theme-text-muted)] hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Log Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 relative z-10 w-full">
        <div className="absolute top-4 right-4 md:top-8 md:right-8 z-50">
          <ThemeToggle />
        </div>
        {children}
      </main>

      {/* Mobile nav (simple version) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 glass-panel border-b-0 border-x-0 rounded-b-none z-50 flex justify-between px-6 py-3">
        {links.map(link => (
             <NavLink
             key={link.to}
             to={link.to}
             end={link.end}
             className={({ isActive }) => 
               `flex flex-col items-center p-2 rounded-lg ${isActive ? 'text-primary-400' : 'text-[var(--theme-text-muted)]'}`
             }
           >
             <link.icon className="w-6 h-6" />
           </NavLink>
        ))}
      </div>
    </div>
  );
}
