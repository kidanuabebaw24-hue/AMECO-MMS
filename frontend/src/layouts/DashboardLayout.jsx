import React, { useState } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    FileText,
    Users,
    Settings,
    LogOut,
    Menu,
    X,
    Bell,
    ChevronRight,
    Globe2,
    Layers,
    Mic2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const DashboardLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'Articles', path: '/articles', icon: <FileText size={20} />, roles: ['AUTHOR'] },
        { name: 'Editorial Review', path: '/articles', icon: <FileText size={20} />, roles: ['EDITOR'] },
        { name: 'Publication', path: '/articles', icon: <Globe2 size={20} />, roles: ['REPORTER'] },
        { name: 'News Desk', path: '/articles', icon: <Mic2 size={20} />, roles: ['NEWSREADER'] },
        { name: 'Categories', path: '/categories', icon: <Layers size={20} />, roles: ['ADMIN', 'EDITOR'] },
        { name: 'Users', path: '/users', icon: <Users size={20} />, roles: ['ADMIN'] },
        { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
    ];

    return (
        <div className="flex h-screen bg-gray-50 font-sans text-gray-900 overflow-hidden">
            {/* Sidebar */}
            <aside
                className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-gray-200 transition-all duration-300 ease-in-out flex flex-col z-30`}
            >
                <div className="p-6 flex items-center justify-between">
                    {isSidebarOpen ? (
                        <h1 className="text-xl font-bold text-primary-600 tracking-tight">AMECO MMS</h1>
                    ) : (
                        <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">A</div>
                    )}
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="p-1 hover:bg-gray-100 rounded-md lg:hidden"
                    >
                        <Menu size={20} />
                    </button>
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4">
                    {navItems.map((item) => {
                        const userRole = user?.role?.replace('ROLE_', '');
                        const hasAccess = !item.roles || item.roles.some(r => r.replace('ROLE_', '') === userRole);

                        return hasAccess && (
                            <Link
                                key={item.name}
                                to={item.path}
                                className={`flex items-center p-3 rounded-xl transition-all duration-200 group ${location.pathname === item.path
                                    ? 'bg-primary-50 text-primary-600'
                                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                                    }`}
                            >
                                <span className={`${location.pathname === item.path ? 'text-primary-600' : 'text-gray-400 group-hover:text-gray-600'}`}>
                                    {item.icon}
                                </span>
                                {isSidebarOpen && (
                                    <span className="ml-3 font-medium text-sm">{item.name}</span>
                                )}
                                {isSidebarOpen && location.pathname === item.path && (
                                    <ChevronRight size={16} className="ml-auto opacity-50" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-gray-100">
                    <button
                        onClick={handleLogout}
                        className="flex items-center w-full p-3 text-gray-500 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all duration-200 group"
                    >
                        <LogOut size={20} className="group-hover:text-red-600" />
                        {isSidebarOpen && <span className="ml-3 font-medium text-sm">Sign Out</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Header */}
                <header className="h-16 bg-red-600 border-b border-red-700 flex items-center justify-between px-8 z-20">
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="p-2 hover:bg-red-500 rounded-lg hidden lg:block text-white transition-colors"
                    >
                        {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>

                    <div className="flex items-center space-x-4">
                        <button className="p-2 text-red-100 hover:text-white hover:bg-red-500 rounded-full relative transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-white rounded-full border-2 border-red-600"></span>
                        </button>
                        <div className="flex items-center space-x-3 border-l border-red-500/50 pl-4 ml-4">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-semibold text-white">{user?.email}</p>
                                <p className="text-xs text-red-100 uppercase tracking-wider font-bold">{user?.role}</p>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center text-primary-700 font-bold border-2 border-primary-200 shadow-sm">
                                {user?.email?.[0].toUpperCase()}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-8 bg-gray-50/50">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
