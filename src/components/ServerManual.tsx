import { ManualChapter } from '../data/manualContent';
import './ServerManual.css';

interface ServerManualProps {
    lang: 'ko' | 'en';
    isEditMode: boolean;
    manualContent: {
        chapter1: ManualChapter;
        chapter2: ManualChapter;
        chapter3: ManualChapter;
        chapter4: ManualChapter;
    };
    onContentUpdate: (language: 'ko' | 'en', chapterKey: string, sectionIndex: number, newHtml: string) => void;
}

const ServerManual: React.FC<ServerManualProps> = ({ lang, isEditMode, manualContent, onContentUpdate }) => {
    return (
        <div className="manual-container">
            <header className="page-header">
                <h1>{lang === 'ko' ? '준스시 서버 교육 매뉴얼 (2026.02)' : "Joon's Sushi Server Training Manual (2026.02)"}</h1>
            </header>

            {Object.entries(manualContent).map(([chapterKey, chapter], index) => (
                <div key={index} className="manual-chapter">
                    <h2 className="chapter-title">{chapter.title}</h2>
                    {chapter.sections.map((section, sIndex) => (
                        <div key={sIndex} className="manual-section">
                            <h3 className="section-subtitle">{section.subtitle}</h3>
                            <div
                                className={`section-content ${isEditMode ? 'editable-active' : ''}`}
                                contentEditable={isEditMode}
                                suppressContentEditableWarning={true}
                                onBlur={(e) => onContentUpdate(lang, chapterKey, sIndex, e.currentTarget.innerHTML)}
                                dangerouslySetInnerHTML={{ __html: section.content }}
                            ></div>
                        </div>
                    ))}
                </div>
            ))}

            <footer className="manual-footer">
                <div className="important-note">
                    📌 Respectful communication and mutual consideration are the foundation of strong teamwork.
                </div>
            </footer>
        </div>
    );
};

export default ServerManual;
