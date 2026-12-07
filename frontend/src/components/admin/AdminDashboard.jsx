import { useState } from 'react';
import { useAuthStore } from '@/store';
import ProductList from './ProductList';
import CategoryManager from './CategoryManager';
import SettingsPanel from './SettingsPanel';
import {
  Package,
  FolderOpen,
  Settings,
  LogOut,
  Menu,
  X,
  Droplets,
} from 'lucide-react';
import { cn } from '@/utils';
import toast from 'react-hot-toast';

const TABS = [
  { id: 'products', label: 'Products', icon: Package },
  { id: 'categories', label: 'Categories', icon: FolderOpen },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function AdminDashboard() {
  const { admin, logout } = useAuthStore();
  const [activeTab, setActiveTab] = useState('products');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out');
  };

  const renderPanel = () => {
    switch (activeTab) {
      case 'products':
        return <ProductList />;
      case 'categories':
        return <CategoryManager />;
      case 'settings':
        return <SettingsPanel />;
      default:
        return <ProductList />;
    }
  };

  return (
    <div className="min-h-screen bg-steel-50 flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="lg:hidden flex items-center justify-between bg-navy-500 text-white px-4 py-3">
        <div className="flex items-center gap-2">
          <Droplets className="w-6 h-6 text-aqua-400" />
          <span className="font-heading font-bold text-lg">Admin</span>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg hover:bg-navy-400 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Toggle menu"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Tab Bar */}
      {sidebarOpen && (
        <nav className="lg:hidden bg-navy-500 border-t border-navy-400 px-2 pb-2">
          <div className="flex flex-wrap gap-1">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSidebarOpen(false);
                  }}
                  className={cn(
                    'flex items-center gap-2 px-4 py-3 rounded-lg font-body text-sm font-medium transition-colors min-h-[44px]',
                    activeTab === tab.id
                      ? 'bg-aqua-500 text-white'
                      : 'text-steel-200 hover:bg-navy-400'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-3 rounded-lg font-body text-sm font-medium text-red-300 hover:bg-navy-400 transition-colors min-h-[44px]"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </nav>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-navy-500 text-white min-h-screen">
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-6 border-b border-navy-400">
          <div className="w-10 h-10 rounded-xl bg-aqua-500/20 flex items-center justify-center">
            <Droplets className="w-5 h-5 text-aqua-400" />
          </div>
          <div>
            <h2 className="font-heading font-bold text-base">Admin Panel</h2>
            <p className="text-steel-300 text-xs font-body">Manage catalog</p>
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 p-4 space-y-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-lg font-body text-sm font-medium transition-colors min-h-[44px]',
                  activeTab === tab.id
                    ? 'bg-aqua-500 text-white shadow-lg shadow-aqua-500/25'
                    : 'text-steel-200 hover:bg-navy-400 hover:text-white'
                )}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-navy-400">
          <div className="flex items-center gap-3 px-2 mb-3">
            <div className="w-8 h-8 rounded-full bg-aqua-500/20 flex items-center justify-center text-aqua-400 font-heading text-sm font-bold">
              {admin?.name?.charAt(0)?.toUpperCase() || 'A'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-white truncate">
                {admin?.name || 'Admin'}
              </p>
              <p className="text-xs text-steel-300 truncate">
                {admin?.email || ''}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-red-300 hover:bg-red-500/10 transition-colors min-h-[44px]"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        {/* Top Bar (desktop) */}
        <div className="hidden lg:flex items-center justify-between bg-white border-b border-steel-100 px-8 py-4">
          <div>
            <h1 className="font-heading text-xl font-bold text-navy-500 capitalize">
              {activeTab}
            </h1>
            <p className="text-sm text-steel-400 font-body">
              Manage your {activeTab === 'settings' ? 'business settings' : activeTab}
            </p>
          </div>
          <p className="text-sm font-body text-steel-500">
            Welcome, <span className="font-medium text-navy-500">{admin?.name || 'Admin'}</span>
          </p>
        </div>

        {/* Panel */}
        <div className="p-4 sm:p-6 lg:p-8">
          {renderPanel()}
        </div>
      </main>
    </div>
  );
}
