import { Home, Shield, Zap, Link as LinkIcon } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Layout = ({ children }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home', path: '/' },
    { id: 'shield', icon: Shield, label: 'Shield', path: '/immune' },
    { id: 'zap', icon: Zap, label: 'Zap', path: '/freedom' },
    { id: 'link', icon: LinkIcon, label: 'Split', path: '/split' },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Glow Effects/Blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Primary glow blob - top left */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        
        {/* Secondary glow blob - top right */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-aura rounded-full blur-3xl opacity-50 animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        {/* Tertiary glow blob - bottom center */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-70 animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Additional subtle glow - center */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-aura/30 rounded-full blur-3xl"></div>
      </div>

      {/* Main Content */}
      <main className="pb-20">
        {children}
      </main>

      {/* Fixed Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 glass-card mx-4 mb-4 rounded-2xl px-4 py-3 z-50">
        <div className="flex justify-around items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            
            return (
              <NavLink
                key={item.id}
                to={item.path}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'text-primary scale-110'
                      : 'text-gray-400 hover:text-gray-300'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      size={24}
                      className={isActive ? 'drop-shadow-glow' : ''}
                      style={
                        isActive
                          ? {
                              filter: 'drop-shadow(0 0 8px rgba(96, 165, 250, 0.6))',
                            }
                          : {}
                      }
                    />
                    <span className="text-xs font-medium">{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Layout;

