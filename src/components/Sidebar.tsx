import React from 'react';
import { LayoutDashboard, FileText, Users, Clock, GraduationCap, UtensilsCrossed, Menu, X } from 'lucide-react';
import './Sidebar.css';

interface SidebarProps {
    selectedMenu: string;
    onMenuSelect: (menu: string) => void;
    lang: 'ko' | 'en';
    onLangChange: (lang: 'ko' | 'en') => void;
    isGlobalEditMode: boolean;
    isTranslating: boolean;
    onToggleGlobalEdit: () => void;
    onReset: () => void;
    isOpen: boolean;
    onToggleSidebar: () => void;
    employeeName?: string;
    onLogout?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
    selectedMenu, onMenuSelect, lang, onLangChange,
    isGlobalEditMode, isTranslating, onToggleGlobalEdit, onReset,
    isOpen, onToggleSidebar, employeeName, onLogout
}) => {
    const menus = [
        { id: 'dashboard', label: lang === 'ko' ? '대시보드' : 'Dashboard', icon: <LayoutDashboard size={20} /> },
        { id: 'rules', label: lang === 'ko' ? '회사 규칙' : 'Company Rules', icon: <FileText size={20} /> },
        { id: 'hospitality', label: lang === 'ko' ? '손님 응대' : 'Guest Service', icon: <Users size={20} /> },
        { id: 'sushibar', label: lang === 'ko' ? '스시 바 상호작용' : 'Sushi Bar Interaction', icon: <UtensilsCrossed size={20} /> },
        { id: 'training', label: lang === 'ko' ? '교육 자료' : 'Training Materials', icon: <GraduationCap size={20} /> },
        { id: 'attendance', label: lang === 'ko' ? '근태 입력' : 'Attendance', icon: <Clock size={20} /> },
    ];

    return (
        <div className={`sidebar ${isOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
            {/* 토글 버튼 — 항상 표시 */}
            <button className="sidebar-toggle-btn" onClick={onToggleSidebar} title={isOpen ? '접기' : '열기'}>
                {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {isOpen && (
                <>
                    <div className="sidebar-header">
                        <div className="header-top">
                            <span className="header-title">JooN's Sushi</span>
                            <div className="lang-toggle">
                                <button className={`lang-btn ${lang === 'ko' ? 'active' : ''}`} onClick={() => onLangChange('ko')}>한글</button>
                                <button className={`lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => onLangChange('en')}>ENG</button>
                            </div>
                        </div>
                        {employeeName && (
                            <div className="sidebar-employee-info">
                                <span>👤 {employeeName}</span>
                                {onLogout && (
                                    <button className="sidebar-logout-btn" onClick={onLogout}>로그아웃</button>
                                )}
                            </div>
                        )}
                    </div>
                    <ul className="sidebar-menu">
                        {menus.map((menu) => (
                            <li
                                key={menu.id}
                                className={`menu-item ${selectedMenu === menu.id ? 'selected' : ''}`}
                                onClick={() => onMenuSelect(menu.id)}
                            >
                                <span className="menu-item-icon">{menu.icon}</span>
                                <span className="menu-item-label">{menu.label}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="sidebar-actions">
                        {isTranslating && <span className="translating-indicator">🔄 {lang === 'ko' ? '번역 중...' : 'Translating...'}</span>}
                        <button onClick={onReset} className="sidebar-reset-btn" title={lang === 'ko' ? '초기 상태로 되돌리기' : 'Reset to initial state'}>
                            🔄 {lang === 'ko' ? '초기화' : 'Reset'}
                        </button>
                        <button onClick={onToggleGlobalEdit} className={`sidebar-edit-btn ${isGlobalEditMode ? 'active' : ''}`}>
                            {isGlobalEditMode ? (lang === 'ko' ? '🔒 수정 완료' : '🔒 Done Editing') : (lang === 'ko' ? '🔓 전 카테고리 편집' : '🔓 Global Edit')}
                        </button>
                    </div>
                </>
            )}

            {/* 접힌 상태: 아이콘만 표시 */}
            {!isOpen && (
                <ul className="sidebar-menu-collapsed">
                    {menus.map((menu) => (
                        <li
                            key={menu.id}
                            className={`menu-item-icon-only ${selectedMenu === menu.id ? 'selected' : ''}`}
                            onClick={() => { onMenuSelect(menu.id); }}
                            title={menu.label}
                        >
                            {menu.icon}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Sidebar;
