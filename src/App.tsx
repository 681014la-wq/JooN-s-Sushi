import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ServerManual from './components/ServerManual';
import EditToolbar from './components/EditToolbar';
import Login from './components/Login';
import { MANUAL_CONTENT } from './data/manualContent';
import { DEFAULT_MANUAL_CONTENT } from './data/manualContent.default';
import { translateHtml } from './services/translationService';
import { Employee, SESSION_DURATION_DAYS, SESSION_KEY } from './data/employees';
import './App.css';

interface StoredSession {
    employeeId: string;
    employeeName: string;
    sessionId: string;
    expiresAt: number;
}

function getStoredSession(): StoredSession | null {
    try {
        const raw = localStorage.getItem(SESSION_KEY);
        if (!raw) return null;
        const session: StoredSession = JSON.parse(raw);
        if (Date.now() > session.expiresAt) {
            localStorage.removeItem(SESSION_KEY);
            return null;
        }
        return session;
    } catch { return null; }
}

function saveSession(emp: Employee, sessionId: string) {
    const session: StoredSession = {
        employeeId: emp.id,
        employeeName: emp.name,
        sessionId,
        expiresAt: Date.now() + SESSION_DURATION_DAYS * 24 * 60 * 60 * 1000,
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

function App() {
    const [selectedMenu, setSelectedMenu] = useState('dashboard');
    const [lang, setLang] = useState<'ko' | 'en'>('en');
    const [isGlobalEditMode, setIsGlobalEditMode] = useState(false);
    const [manualData, setManualData] = useState(() => {
        const saved = localStorage.getItem('joon_manual_data_v2');
        return saved ? JSON.parse(saved) : MANUAL_CONTENT;
    });
    const [isPanelExpanded, setIsPanelExpanded] = useState(false);
    const [isTranslating, setIsTranslating] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(true);

    // 로그인 세션 상태
    const [currentEmployee, setCurrentEmployee] = useState<StoredSession | null>(() => getStoredSession());

    // 앱 열 때마다 세션 갱신 (7일 리셋)
    useEffect(() => {
        const stored = getStoredSession();
        if (stored) {
            // 기존 직원 객체로 세션 갱신
            const emp: Employee = { id: stored.employeeId, name: stored.employeeName, pin: '' };
            saveSession(emp, stored.sessionId);
        }
    }, []);

    const handleLogin = (emp: Employee, sessionId: string) => {
        saveSession(emp, sessionId);
        setCurrentEmployee({ employeeId: emp.id, employeeName: emp.name, sessionId, expiresAt: 0 });
    };

    const handleLogout = () => {
        localStorage.removeItem(SESSION_KEY);
        setCurrentEmployee(null);
    };

    const handleToggleGlobalEdit = () => {
        if (!isGlobalEditMode) {
            const password = prompt(lang === 'ko' ? '비밀번호를 입력하세요:' : 'Enter password:');
            if (password === '2233') {
                setIsGlobalEditMode(true);
            } else if (password !== null) {
                alert(lang === 'ko' ? '비밀번호가 틀렸습니다.' : 'Incorrect password.');
            }
        } else {
            // 수정 모드 종료 시 로컬 스토리지에 저장
            localStorage.setItem('joon_manual_data_v2', JSON.stringify(manualData));
            alert(lang === 'ko' ? '전체 카테고리의 수정사항이 저장되었습니다. (새로고침해도 유지됩니다!)' : 'Global changes saved to local storage! (Preserved after refresh)');
            setIsGlobalEditMode(false);
        }
    };

    const handleResetContent = () => {
        const password = prompt(lang === 'ko' ? '초기화 비밀번호를 입력하세요:' : 'Enter reset password:');
        if (password === '2233') {
            if (window.confirm(lang === 'ko' ? '모든 수정사항을 삭제하고 초기 상태로 되돌리겠습니까?' : 'Are you sure you want to delete all edits and reset to the initial state?')) {
                setManualData(DEFAULT_MANUAL_CONTENT);
                localStorage.removeItem('joon_manual_data_v2');
                alert(lang === 'ko' ? '초기화되었습니다.' : 'Content has been reset.');
            }
        } else if (password !== null) {
            alert(lang === 'ko' ? '비밀번호가 틀렸습니다.' : 'Incorrect password.');
        }
    };

    const handleContentUpdate = async (language: 'ko' | 'en', chapterKey: string, sectionIndex: number, newHtml: string) => {
        // 먼저 수정된 언어의 데이터 바로 업데이트
        const newData = { ...manualData };
        (newData[language] as any)[chapterKey].sections[sectionIndex].content = newHtml;
        setManualData(newData);

        // 한국어 수정 시 영문 자동 번역
        if (language === 'ko') {
            setIsTranslating(true);
            try {
                const translatedHtml = await translateHtml(newHtml);
                const syncedData = { ...newData };
                (syncedData['en'] as any)[chapterKey].sections[sectionIndex].content = translatedHtml;
                setManualData(syncedData);
            } catch (err) {
                console.error('자동 번역 실패:', err);
            } finally {
                setIsTranslating(false);
            }
        }
    };

    const renderEditable = (chapterKey: string, sectionIndex: number) => {
        const content = (manualData[lang] as any)[chapterKey].sections[sectionIndex];
        return (
            <div className="manual-section">
                <h3 className="section-subtitle">{content.subtitle}</h3>
                <div
                    className={`section-content ${isGlobalEditMode ? 'editable-active' : ''}`}
                    contentEditable={isGlobalEditMode}
                    suppressContentEditableWarning={true}
                    onBlur={(e) => handleContentUpdate(lang, chapterKey, sectionIndex, e.currentTarget.innerHTML)}
                    dangerouslySetInnerHTML={{ __html: content.content }}
                ></div>
            </div>
        );
    };

    const renderContent = () => {
        switch (selectedMenu) {
            case 'dashboard':
                return <Dashboard lang={lang} />;
            case 'rules':
                return (
                    <div className="page-content">
                        <h1>{lang === 'ko' ? '회사 규칙' : 'Company Rules'}</h1>
                        {renderEditable('chapter1', 0)}
                        {renderEditable('chapter1', 3)}
                    </div>
                );
            case 'sushibar':
                return (
                    <div className="page-content sushibar-page">
                        <h1>{lang === 'ko' ? '스시 바 상호작용' : 'Sushi Bar Interaction'}</h1>
                        {renderEditable('chapter3', 4)}
                    </div>
                );
            case 'hospitality':
                return (
                    <div className="page-content">
                        <h1>{lang === 'ko' ? '손님 응대' : 'Guest Service'}</h1>
                        {renderEditable('chapter2', 0)}
                        {renderEditable('chapter2', 1)}
                        {renderEditable('chapter2', 2)}
                    </div>
                );
            case 'attendance':
                return (
                    <div className="page-content">
                        <h1>{lang === 'ko' ? '근태 입력' : 'Attendance'}</h1>
                        {renderEditable('chapter4', 2)}
                        <div className="attendance-form" style={{ marginTop: '20px', border: '1px solid #dee2e6', padding: '20px' }}>
                            <p>{lang === 'ko' ? '출퇴근 버튼 및 휴가 신청 양식이 이곳에 위치합니다.' : 'Clock-in/out buttons and time-off request forms are located here.'}</p>
                        </div>
                    </div>
                );
            case 'training':
                return (
                    <ServerManual
                        lang={lang}
                        isEditMode={isGlobalEditMode}
                        manualContent={manualData[lang]}
                        onContentUpdate={handleContentUpdate}
                    />
                );
            default:
                return <div className="page-content"><h1>{lang === 'ko' ? '화면을 선택해주세요' : 'Please select a screen'}</h1></div>;
        }
    };

    // 로그인 안된 경우 로그인 화면
    if (!currentEmployee) {
        return <Login onLogin={handleLogin} />;
    }

    return (
        <div className="app-container">
            <Sidebar
                selectedMenu={selectedMenu}
                onMenuSelect={setSelectedMenu}
                lang={lang}
                onLangChange={setLang}
                isGlobalEditMode={isGlobalEditMode}
                isTranslating={isTranslating}
                onToggleGlobalEdit={handleToggleGlobalEdit}
                onReset={handleResetContent}
                isOpen={sidebarOpen}
                onToggleSidebar={() => setSidebarOpen(o => !o)}
                employeeName={currentEmployee?.employeeName}
                onLogout={handleLogout}
            />

            <main className="main-content" style={{ marginLeft: sidebarOpen ? '250px' : '48px' }}>
                {isGlobalEditMode && <EditToolbar lang={lang} />}
                {renderContent()}
            </main>

            <aside className={`education-panel ${isPanelExpanded ? 'expanded' : 'collapsed'}`}>
                <div className="panel-header" onClick={() => setIsPanelExpanded(!isPanelExpanded)} style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    {isPanelExpanded && (lang === 'ko' ? '교육 패널' : 'Education Panel')}
                    {isPanelExpanded ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                </div>
                {isPanelExpanded && (
                    <div className="panel-body">
                        <p>{lang === 'ko' ? '현재 학습 가능한 콘텐츠가 없습니다.' : 'There are no contents available for learning at the moment.'}</p>
                    </div>
                )}
            </aside>
        </div>
    );
}

export default App;
