import { NavLink, Outlet } from 'react-router-dom';
import { Home, FileText, PlusCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface NavItem {
  to: string;
  icon: LucideIcon;
  label: string;
}

const Layout = () => {
  const navItems: NavItem[] = [
    { to: '/preview', icon: Home, label: 'Preview' },
    { to: '/posts', icon: FileText, label: 'All Posts' },
    { to: '/posts/new', icon: PlusCircle, label: 'Add New' },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-20 md:w-64 border-r border-x-border flex flex-col p-3 md:p-4">
        <div className="mb-8 px-3">
          <h1 className="text-2xl font-bold text-x-text hidden md:block">Sharing Vision</h1>
          <span className="text-2xl font-bold text-x-text md:hidden">SV</span>
        </div>
        
        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-4 px-3 py-3 rounded-full transition-colors ${
                  isActive 
                    ? 'font-bold text-x-text' 
                    : 'text-x-text-muted hover:bg-x-hover hover:text-x-text'
                }`
              }
            >
              <item.icon size={24} />
              <span className="text-xl hidden md:block">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto border-r border-x-border">
        <Outlet />
      </main>
      
      {/* Right Sidebar */}
      <aside className="hidden lg:block w-80 p-4">
        <div className="sticky top-4">
           <div className="bg-x-surface rounded-2xl p-4 border border-x-border">
             <h2 className="text-xl font-bold mb-4">Why does this web exist?</h2>
             <p className="text-x-text-muted text-sm">For assessment purposes.</p>
           </div>
        </div>
      </aside>
    </div>
  );
};

export default Layout;