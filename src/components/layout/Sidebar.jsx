import { LayoutDashboard, UploadCloud, Building2, FileText, Settings, LogOut } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import './layout.css';

const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/' },
    { icon: UploadCloud, label: 'Upload & Processar', to: '/upload' },
    { icon: FileText, label: 'Arquivos & XMLs', to: '/files' },
    { icon: Building2, label: 'Empresas', to: '/companies' },
];

export function Sidebar() {
    return (
        <aside className="layout-sidebar">
            <div className="sidebar-header">
                <div className="logo-container">
                    <div className="logo-icon">A</div>
                    <span className="logo-text">Alivee</span>
                </div>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) => clsx('nav-item', isActive && 'active')}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <button className="nav-item w-full">
                    <Settings size={20} />
                    <span>Configurações</span>
                </button>
            </div>
        </aside>
    );
}
