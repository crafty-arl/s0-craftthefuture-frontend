import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  FileText, 
  Settings, 
  Sparkles, 
  Plus,
  Search,
  Filter,
  History,
  Star,
  Archive,
  Trash2,
  Palette,
  User,
  LogOut
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { useAuthContext } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import type { ThemeMode } from '@/types';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  onNewConversation: () => void;
  onViewArtifacts: () => void;
  onViewConversations: () => void;
  onSettings: () => void;
  className?: string;
}

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  badge?: number;
  isActive?: boolean;
  onClick: () => void;
  variant?: 'default' | 'primary' | 'secondary';
}

function SidebarItem({ 
  icon, 
  label, 
  badge, 
  isActive = false, 
  onClick, 
  variant = 'default' 
}: SidebarItemProps) {
  return (
    <motion.button
      onClick={onClick}
      className={cn(
        'w-full flex items-center gap-2 sm:gap-3 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200',
        'hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98]',
        isActive && 'bg-primary/20 text-primary border border-primary/30',
        variant === 'primary' && 'bg-primary/10 text-primary-foreground hover:bg-primary/20',
        variant === 'secondary' && 'bg-secondary/10 text-secondary-foreground hover:bg-secondary/20'
      )}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex-shrink-0">
        {icon}
      </div>
      <span className="flex-1 text-left truncate">{label}</span>
      {badge && badge > 0 && (
        <Badge variant="secondary" className="ml-auto text-xs px-1 py-0.5 min-w-[1.25rem] h-5">
          {badge > 99 ? '99+' : badge}
        </Badge>
      )}
    </motion.button>
  );
}

export function Sidebar({ 
  isOpen, 
  onToggle, 
  onNewConversation, 
  onViewArtifacts, 
  onViewConversations, 
  onSettings,
  className 
}: SidebarProps) {
  const { user, logout } = useAuthContext();
  const { theme, setThemeMode } = useTheme();

  const themeModes: { mode: ThemeMode; label: string; icon: string }[] = [
    { mode: 'light-glass', label: 'Light Glass', icon: '☀️' },
    { mode: 'dark-glass', label: 'Dark Glass', icon: '🌙' },
    { mode: 'vibrant', label: 'Vibrant', icon: '🌈' },
    { mode: 'soft', label: 'Soft', icon: '🌸' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -300, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className={cn(
            'fixed left-0 top-0 h-full w-80 max-w-[85vw] z-40',
            'bg-white/5 backdrop-blur-xl border-r border-white/10',
            'glass-card sm:glass-card-soft md:glass-card',
            className
          )}
        >
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="p-4 sm:p-6 border-b border-white/10">
              <div className="flex items-center justify-between mb-4">
                <motion.div
                  className="flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                >
                  <Sparkles className="h-6 w-6 text-primary" />
                  <h2 className="text-lg font-bold">Corey</h2>
                </motion.div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onToggle}
                  className="h-8 w-8 p-0"
                >
                  ×
                </Button>
              </div>

              {/* User Profile */}
              <div className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg bg-white/5">
                <Avatar className="h-8 w-8 sm:h-10 sm:w-10">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {user?.email?.charAt(0).toUpperCase() || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-medium truncate">
                    {user?.name || user?.email || 'User'}
                  </p>
                  <p className="text-xs text-muted-foreground truncate hidden sm:block">
                    {user?.email || 'demo@example.com'}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  className="h-8 w-8 p-0"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="p-3 sm:p-4 border-b border-white/10">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 sm:mb-3">
                Quick Actions
              </h3>
              <div className="space-y-1 sm:space-y-2">
                <SidebarItem
                  icon={<Plus className="h-4 w-4" />}
                  label="New Conversation"
                  onClick={onNewConversation}
                  variant="primary"
                />
                <SidebarItem
                  icon={<Search className="h-4 w-4" />}
                  label="Search"
                  onClick={() => {}}
                />
                <SidebarItem
                  icon={<Filter className="h-4 w-4" />}
                  label="Filter"
                  onClick={() => {}}
                />
              </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 p-3 sm:p-4 overflow-y-auto">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 sm:mb-3">
                Navigation
              </h3>
              <div className="space-y-1 sm:space-y-2">
                <SidebarItem
                  icon={<MessageSquare className="h-4 w-4" />}
                  label="Conversations"
                  badge={5}
                  onClick={onViewConversations}
                  isActive={true}
                />
                <SidebarItem
                  icon={<FileText className="h-4 w-4" />}
                  label="Artifacts"
                  badge={12}
                  onClick={onViewArtifacts}
                />
                <SidebarItem
                  icon={<History className="h-4 w-4" />}
                  label="Recent"
                  onClick={() => {}}
                />
                <SidebarItem
                  icon={<Star className="h-4 w-4" />}
                  label="Favorites"
                  onClick={() => {}}
                />
                <SidebarItem
                  icon={<Archive className="h-4 w-4" />}
                  label="Archived"
                  onClick={() => {}}
                />
              </div>
            </div>

            {/* Theme Selector */}
            <div className="p-3 sm:p-4 border-t border-white/10">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 sm:mb-3">
                Theme
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-2">
                {themeModes.map(({ mode, label, icon }) => (
                  <motion.button
                    key={mode}
                    onClick={() => setThemeMode(mode)}
                    className={cn(
                      'flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs font-medium transition-all duration-200',
                      'hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98]',
                      theme.mode === mode
                        ? 'bg-primary/20 text-primary border border-primary/30'
                        : 'bg-white/5 text-muted-foreground'
                    )}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="text-sm">{icon}</span>
                    <span className="truncate text-xs">{label}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Settings */}
            <div className="p-3 sm:p-4 border-t border-white/10">
              <SidebarItem
                icon={<Settings className="h-4 w-4" />}
                label="Settings"
                onClick={onSettings}
              />
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
