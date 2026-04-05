'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Music, 
  Home, 
  ListMusic, 
  Mic2, 
  Radio, 
  User,
  LogOut,
  Settings,
  BarChart3
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Sidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-purple-950 to-black border-r border-purple-800 flex flex-col z-50">
      {/* Logo */}
      <div className="p-6 border-b border-purple-800">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <Music className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white">SoundWave</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        <NavLink 
          href="/" 
          label="Home" 
          icon={<Home className="h-4 w-4" />}
          active={isActive('/')}
        />
        <NavLink 
          href="/playlists" 
          label="My Playlists" 
          icon={<ListMusic className="h-4 w-4" />}
          active={isActive('/playlists')}
        />
        <NavLink 
          href="/listening-rooms" 
          label="Listening Rooms" 
          icon={<Radio className="h-4 w-4" />}
          active={isActive('/listening-rooms')}
        />
        <NavLink 
          href="/dashboard" 
          label="Dashboard" 
          icon={<BarChart3 className="h-4 w-4" />}
          active={isActive('/dashboard')}
        />

        <div className="pt-4 border-t border-purple-800 mt-4">
          <p className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase">Admin</p>
          <NavLink 
            href="/admin" 
            label="Admin Panel" 
            icon={<Settings className="h-4 w-4" />}
            active={isActive('/admin')}
          />
        </div>
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-purple-800 space-y-2">
        <NavLink 
          href="/profile" 
          label="Profile" 
          icon={<User className="h-4 w-4" />}
          active={isActive('/profile')}
        />
        <Button
          variant="ghost"
          className="w-full justify-start text-muted-foreground hover:text-foreground"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>
    </aside>
  );
}

function NavLink({ 
  href, 
  label, 
  icon, 
  active 
}: { 
  href: string; 
  label: string; 
  icon: React.ReactNode;
  active: boolean;
}) {
  return (
    <Link href={href}>
      <Button
        variant="ghost"
        className={`w-full justify-start ${
          active 
            ? 'bg-purple-600/50 text-purple-100 hover:bg-purple-600/60' 
            : 'text-muted-foreground hover:text-foreground hover:bg-purple-900/30'
        }`}
      >
        {icon}
        <span className="ml-2">{label}</span>
      </Button>
    </Link>
  );
}
