import React, { useRef } from 'react';
import './EditToolbar.css';

interface EditToolbarProps {
    lang: 'ko' | 'en';
}

const FONT_SIZES = [10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 48];

const EditToolbar: React.FC<EditToolbarProps> = ({ lang }) => {
    const savedRange = useRef<Range | null>(null);

    // contentEditable에서 포커스가 빠지기 전에 선택 영역 저장
    const saveSelection = () => {
        const selection = window.getSelection();
        if (selection && selection.rangeCount > 0) {
            savedRange.current = selection.getRangeAt(0).cloneRange();
        }
    };

    // 저장된 선택 영역 복원
    const restoreSelection = () => {
        const selection = window.getSelection();
        if (selection && savedRange.current) {
            selection.removeAllRanges();
            selection.addRange(savedRange.current);
        }
    };

    // 버튼: onMouseDown + preventDefault → 포커스 유지, 바로 execCommand
    const execCmd = (e: React.MouseEvent, cmd: string, value?: string) => {
        e.preventDefault();
        document.execCommand('styleWithCSS', false, 'true');
        document.execCommand(cmd, false, value);
    };

    // 폰트 크기: mousedown에서 선택 영역 저장 → onChange에서 복원 후 적용
    const handleSizeMouseDown = () => {
        saveSelection();
    };

    const handleFontSize = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const px = e.target.value;
        restoreSelection();

        const selection = window.getSelection();
        if (!selection || selection.rangeCount === 0) return;
        const range = selection.getRangeAt(0);
        if (range.collapsed) return;

        const span = document.createElement('span');
        span.style.fontSize = px + 'px';

        try {
            range.surroundContents(span);
        } catch {
            const fragment = range.extractContents();
            span.appendChild(fragment);
            range.insertNode(span);
        }

        // 선택한 크기 드롭다운에 그대로 유지
    };

    // 글자색: mousedown에서 선택 영역 저장
    const handleColorMouseDown = () => {
        saveSelection();
    };

    const handleColor = (e: React.ChangeEvent<HTMLInputElement>) => {
        restoreSelection();
        document.execCommand('styleWithCSS', false, 'true');
        document.execCommand('foreColor', false, e.target.value);
    };

    return (
        <div className="gdoc-toolbar">
            {/* 폰트 크기 */}
            <select
                className="gdoc-select"
                title={lang === 'ko' ? '글씨 크기' : 'Font Size'}
                defaultValue=""
                onMouseDown={handleSizeMouseDown}
                onChange={handleFontSize}
            >
                <option value="" disabled>{lang === 'ko' ? '크기' : 'Size'}</option>
                {FONT_SIZES.map(s => (
                    <option key={s} value={s}>{s}px</option>
                ))}
            </select>

            <div className="gdoc-divider" />

            <button className="gdoc-btn" title="Bold" onMouseDown={(e) => execCmd(e, 'bold')}><b>B</b></button>
            <button className="gdoc-btn" title="Italic" onMouseDown={(e) => execCmd(e, 'italic')}><i>I</i></button>
            <button className="gdoc-btn" title="Underline" onMouseDown={(e) => execCmd(e, 'underline')}><u>U</u></button>
            <button className="gdoc-btn" title="Strikethrough" onMouseDown={(e) => execCmd(e, 'strikeThrough')}><s>S</s></button>

            <div className="gdoc-divider" />

            {/* 글자색 */}
            <label className="gdoc-color-label" title={lang === 'ko' ? '글자 색' : 'Text Color'} onMouseDown={handleColorMouseDown}>
                A
                <input type="color" defaultValue="#d93024" onChange={handleColor} />
            </label>

            <div className="gdoc-divider" />

            <button className="gdoc-btn" title="왼쪽 정렬" onMouseDown={(e) => execCmd(e, 'justifyLeft')}>⬅</button>
            <button className="gdoc-btn" title="가운데 정렬" onMouseDown={(e) => execCmd(e, 'justifyCenter')}>⬌</button>
            <button className="gdoc-btn" title="오른쪽 정렬" onMouseDown={(e) => execCmd(e, 'justifyRight')}>➡</button>

            <div className="gdoc-divider" />

            <button className="gdoc-btn" title="번호 목록" onMouseDown={(e) => execCmd(e, 'insertOrderedList')}>1.</button>
            <button className="gdoc-btn" title="글머리 목록" onMouseDown={(e) => execCmd(e, 'insertUnorderedList')}>•</button>

            <div className="gdoc-divider" />

            {/* 실행 취소 / 되돌리기 */}
            <button
                className="gdoc-btn"
                title={lang === 'ko' ? '이전으로 (Ctrl+Z)' : 'Undo (Ctrl+Z)'}
                onMouseDown={(e) => execCmd(e, 'undo')}
            >↩ {lang === 'ko' ? '이전' : 'Undo'}</button>
            <button
                className="gdoc-btn"
                title={lang === 'ko' ? '이후로 (Ctrl+Y)' : 'Redo (Ctrl+Y)'}
                onMouseDown={(e) => execCmd(e, 'redo')}
            >↪ {lang === 'ko' ? '이후' : 'Redo'}</button>
        </div>
    );
};

export default EditToolbar;
