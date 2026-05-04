import { Bell, ChevronDown, Search, Building } from 'lucide-react';
import './layout.css';

export function Header() {
    return (
        <header className="layout-header">
            <div className="header-search">
                <Search size={18} className="text-gray-400" />
                <input type="text" placeholder="Buscar arquivos, empresas..." className="search-input" />
            </div>

            <div className="header-actions">
                <div className="company-switcher">
                    <div className="company-icon">
                        <Building size={16} />
                    </div>
                    <div className="company-info">
                        <span className="company-label">Empresa Atual</span>
                        <span className="company-name">Madeira Contabilidade</span>
                    </div>
                    <ChevronDown size={16} className="text-gray-400" />
                </div>

                <button className="icon-button relative">
                    <Bell size={20} />
                    <span className="notification-badge"></span>
                </button>

                <div className="user-profile">
                    <div className="avatar">MM</div>
                </div>
            </div>
        </header>
    );
}
