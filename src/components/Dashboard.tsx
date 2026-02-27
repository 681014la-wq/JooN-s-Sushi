import React, { useState, useEffect } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import './Dashboard.css';

interface Reservation {
    date: string; // 'YYYY-MM-DD'
    time: string;
    nameKo: string;
    nameEn: string;
    phone: string;
    guests: number | string;
    status: 'confirmed' | 'waiting';
    noteKo: string;
    noteEn: string;
    isExample?: boolean;
}

interface DashboardProps {
    lang: 'ko' | 'en';
}

// LA 시간 기준 오늘 날짜 'YYYY-MM-DD' 반환
function getLATodayStr(): string {
    return new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
}

function getDaysInMonth(year: number, month: number) {
    return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
    return new Date(year, month, 1).getDay();
}

const Dashboard: React.FC<DashboardProps> = ({ lang }) => {
    const [todayStr, setTodayStr] = useState(getLATodayStr());

    // 1분마다 LA 오늘 날짜 갱신
    useEffect(() => {
        const interval = setInterval(() => {
            setTodayStr(getLATodayStr());
        }, 60000);
        return () => clearInterval(interval);
    }, []);

    const today = new Date(todayStr + 'T12:00:00');

    const INITIAL_RESERVATIONS: Reservation[] = [
        { date: todayStr, time: "17:30", nameKo: "", nameEn: "", phone: "", guests: "", status: "confirmed", noteKo: "", noteEn: "", isExample: true },
        { date: todayStr, time: "18:30", nameKo: "", nameEn: "", phone: "", guests: "", status: "waiting", noteKo: "", noteEn: "", isExample: true },
        { date: todayStr, time: "19:30", nameKo: "", nameEn: "", phone: "", guests: "", status: "confirmed", noteKo: "", noteEn: "", isExample: true },
    ];

    const [reservations, setReservations] = useState<Reservation[]>(INITIAL_RESERVATIONS);
    const [calendarOpen, setCalendarOpen] = useState(false);
    const [selectedDate, setSelectedDate] = useState<string>(todayStr);
    const [calendarYear, setCalendarYear] = useState(today.getFullYear());
    const [calendarMonth, setCalendarMonth] = useState(today.getMonth());

    const t = {
        title: lang === 'ko' ? '실시간 업무 대시보드 (EMR)' : 'Real-time Work Dashboard (EMR)',
        status: lang === 'ko' ? '운영 중' : 'OPERATIONAL',
        reservation: lang === 'ko' ? '오늘의 예약 현황' : "Today's Reservations",
        time: lang === 'ko' ? '시간' : 'Time',
        name: lang === 'ko' ? '성함' : 'Name',
        guests: lang === 'ko' ? '인원' : 'Guests',
        statusAttr: lang === 'ko' ? '상태' : 'Status',
        notePhone: lang === 'ko' ? '비고(전화번호)' : 'Note(Phone)',
        confirmed: lang === 'ko' ? '확정' : 'Confirmed',
        waiting: lang === 'ko' ? '대기' : 'Waiting',
        add: lang === 'ko' ? '예약 추가' : 'Add Reservation',
        calendarTitle: lang === 'ko' ? '예약 캘린더' : 'Reservation Calendar',
        monthNames: lang === 'ko'
            ? ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월']
            : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        dayNames: lang === 'ko'
            ? ['일', '월', '화', '수', '목', '금', '토']
            : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    };

    const reservationsByDate = reservations.reduce<Record<string, Reservation[]>>((acc, r) => {
        if (!acc[r.date]) acc[r.date] = [];
        acc[r.date].push(r);
        return acc;
    }, {});

    const handleUpdate = (index: number, field: keyof Reservation, value: any) => {
        const newRes = [...reservations];
        newRes[index] = { ...newRes[index], [field]: value, isExample: false };
        setReservations(newRes);
    };

    const handleAdd = (date?: string) => {
        const newRes: Reservation = {
            date: date || selectedDate,
            time: "17:00",
            nameKo: "", nameEn: "", phone: "",
            guests: "", status: "waiting",
            noteKo: "", noteEn: "", isExample: false,
        };
        setReservations([...reservations, newRes]);
        if (date) setSelectedDate(date);
    };

    const handleDelete = (index: number) => {
        setReservations(reservations.filter((_, i) => i !== index));
    };

    const handleDateClick = (dateStr: string) => {
        setSelectedDate(dateStr);
    };

    const prevMonth = () => {
        if (calendarMonth === 0) { setCalendarMonth(11); setCalendarYear(y => y - 1); }
        else setCalendarMonth(m => m - 1);
    };
    const nextMonth = () => {
        if (calendarMonth === 11) { setCalendarMonth(0); setCalendarYear(y => y + 1); }
        else setCalendarMonth(m => m + 1);
    };

    const daysInMonth = getDaysInMonth(calendarYear, calendarMonth);
    const firstDay = getFirstDayOfMonth(calendarYear, calendarMonth);

    const filteredReservations = reservations.filter(r => r.date === selectedDate);

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>{t.title}</h1>
                <div className="status-badge">{t.status}</div>
            </header>

            <div className="dashboard-grid">
                {/* 예약 캘린더 섹션 */}
                <section className="dashboard-section calendar-section">
                    <div className="section-header" style={{ cursor: 'pointer' }} onClick={() => setCalendarOpen(o => !o)}>
                        <h2 style={{ margin: 0 }}>{t.calendarTitle}</h2>
                        <span style={{ fontSize: '0.85rem', color: '#495057', display: 'flex', alignItems: 'center', gap: 4 }}>
                            {calendarOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            {calendarOpen ? (lang === 'ko' ? '접기' : 'Collapse') : (lang === 'ko' ? '열기' : 'Expand')}
                        </span>
                    </div>

                    {calendarOpen && (
                        <div className="calendar-body">
                            <div className="calendar-nav">
                                <button className="cal-nav-btn" onClick={prevMonth}>{'<'}</button>
                                <span className="cal-month-label">{calendarYear}년 {t.monthNames[calendarMonth]}</span>
                                <button className="cal-nav-btn" onClick={nextMonth}>{'>'}</button>
                            </div>
                            <div className="calendar-grid">
                                {t.dayNames.map(d => (
                                    <div key={d} className={`cal-day-header ${d === '일' || d === 'Sun' ? 'sun' : d === '토' || d === 'Sat' ? 'sat' : ''}`}>{d}</div>
                                ))}
                                {Array.from({ length: firstDay }).map((_, i) => (
                                    <div key={`empty-${i}`} className="cal-day empty" />
                                ))}
                                {Array.from({ length: daysInMonth }).map((_, i) => {
                                    const day = i + 1;
                                    const dateStr = `${calendarYear}-${String(calendarMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                                    const hasRes = (reservationsByDate[dateStr] || []).length > 0;
                                    const isToday = dateStr === todayStr;
                                    const isSelected = dateStr === selectedDate;
                                    const dayOfWeek = (firstDay + i) % 7;
                                    return (
                                        <div
                                            key={dateStr}
                                            className={`cal-day ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''} ${dayOfWeek === 0 ? 'sun' : dayOfWeek === 6 ? 'sat' : ''}`}
                                            onClick={() => handleDateClick(dateStr)}
                                        >
                                            <span className="cal-day-num">{day}</span>
                                            {hasRes && (
                                                <span className="cal-dot-row">
                                                    {(reservationsByDate[dateStr] || []).slice(0, 3).map((r, ri) => (
                                                        <span key={ri} className={`cal-dot ${r.status}`} />
                                                    ))}
                                                    {(reservationsByDate[dateStr] || []).length > 3 && <span className="cal-dot-more">+{(reservationsByDate[dateStr] || []).length - 3}</span>}
                                                </span>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="cal-legend">
                                <span><span className="cal-dot confirmed" /> {t.confirmed}</span>
                                <span><span className="cal-dot waiting" /> {t.waiting}</span>
                                <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: '#868e96' }}>
                                    📍 LA ({todayStr})
                                </span>
                            </div>
                        </div>
                    )}
                </section>

                {/* 예약 테이블 섹션 */}
                <section className="dashboard-section table-section">
                    <div className="section-header">
                        <h2>
                            {t.reservation}
                            {selectedDate && (
                                <span style={{ fontSize: '0.9rem', fontWeight: 'normal', marginLeft: 10, color: '#1a73e8' }}>
                                    — {selectedDate}{selectedDate === todayStr ? (lang === 'ko' ? ' (오늘)' : ' (Today)') : ''}
                                </span>
                            )}
                        </h2>
                        <button className="btn-add" onClick={() => handleAdd(selectedDate)}>
                            <Plus size={16} /> {t.add}
                        </button>
                    </div>
                    <div className="table-responsive">
                        <table className="emr-table">
                            <thead>
                                <tr>
                                    <th style={{ width: '120px' }}>{lang === 'ko' ? '날짜' : 'Date'}</th>
                                    <th style={{ width: '150px' }}>{t.time}</th>
                                    <th style={{ width: '180px' }}>{t.name}</th>
                                    <th style={{ width: '80px' }}>{t.guests}</th>
                                    <th style={{ width: '140px' }}>{t.statusAttr}</th>
                                    <th>{t.notePhone}</th>
                                    <th style={{ width: '60px' }}></th>
                                </tr>
                            </thead>
                            <tbody>
                                {(selectedDate
                                    ? reservations.filter(r => r.date === selectedDate)
                                    : reservations
                                ).map((res) => {
                                    const actualIndex = reservations.indexOf(res);
                                    const isActuallyExample = res.isExample && !res.nameKo && !res.nameEn && !res.phone;
                                    return (
                                        <tr key={actualIndex} style={isActuallyExample ? { opacity: 0.5 } : {}}>
                                            <td>
                                                <input
                                                    type="date"
                                                    value={res.date}
                                                    onChange={e => handleUpdate(actualIndex, 'date', e.target.value)}
                                                    className="table-input"
                                                    style={{ fontSize: '0.85rem', minWidth: 120 }}
                                                />
                                            </td>
                                            <td style={{ verticalAlign: 'middle' }}>
                                                <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                                                    <select
                                                        value={res.time.split(':')[0]}
                                                        onChange={e => {
                                                            const m = res.time.split(':')[1] || '00';
                                                            handleUpdate(actualIndex, 'time', `${e.target.value}:${m}`);
                                                        }}
                                                        style={{ width: '110px', fontWeight: 'bold', fontSize: '1.2rem', color: '#d93024', appearance: 'none', textAlign: 'center', border: 'none', background: 'transparent', cursor: 'pointer' }}
                                                    >
                                                        {Array.from({ length: 13 }, (_, idx) => {
                                                            const hNum = idx + 10;
                                                            const hVal = hNum.toString().padStart(2, '0');
                                                            let label = '';
                                                            if (lang === 'ko') {
                                                                if (hNum < 12) label = `오전 ${hNum}`;
                                                                else if (hNum === 12) label = `오후 ${hNum}`;
                                                                else label = `오후 ${hNum - 12}`;
                                                            } else {
                                                                if (hNum < 12) label = `AM ${hNum}`;
                                                                else if (hNum === 12) label = `PM ${hNum}`;
                                                                else label = `PM ${hNum - 12}`;
                                                            }
                                                            return <option key={hVal} value={hVal}>{label}</option>;
                                                        })}
                                                    </select>
                                                    <span style={{ fontWeight: 'bold' }}>:</span>
                                                    <select
                                                        value={res.time.split(':')[1]}
                                                        onChange={e => {
                                                            const h = res.time.split(':')[0] || '00';
                                                            handleUpdate(actualIndex, 'time', `${h}:${e.target.value}`);
                                                        }}
                                                        style={{ width: '60px', fontWeight: 'bold', fontSize: '1.2rem', color: '#d93024', appearance: 'none', textAlign: 'center', border: 'none', background: 'transparent', cursor: 'pointer' }}
                                                    >
                                                        {['00', '10', '20', '30', '40', '50'].map(m => <option key={m} value={m}>{m}</option>)}
                                                    </select>
                                                </div>
                                            </td>
                                            <td>
                                                <input
                                                    type="text"
                                                    value={lang === 'ko' ? res.nameKo : res.nameEn}
                                                    onChange={e => handleUpdate(actualIndex, lang === 'ko' ? 'nameKo' : 'nameEn', e.target.value)}
                                                    className="table-input"
                                                    placeholder={isActuallyExample ? (lang === 'ko' ? '김미영 (예시)' : 'Miyoung Kim') : (lang === 'ko' ? '성함 입력' : 'Enter Name')}
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    type="number"
                                                    value={res.guests}
                                                    onChange={e => handleUpdate(actualIndex, 'guests', e.target.value)}
                                                    className="table-input guests-input"
                                                    placeholder={isActuallyExample ? '4' : '0'}
                                                />
                                            </td>
                                            <td>
                                                <select
                                                    value={res.status}
                                                    onChange={e => handleUpdate(actualIndex, 'status', e.target.value as any)}
                                                    className={`status-select ${res.status}`}
                                                >
                                                    <option value="confirmed">{t.confirmed}</option>
                                                    <option value="waiting">{t.waiting}</option>
                                                </select>
                                            </td>
                                            <td>
                                                <div style={{ display: 'flex', gap: '8px' }}>
                                                    <input
                                                        type="text"
                                                        value={res.phone}
                                                        onChange={e => handleUpdate(actualIndex, 'phone', e.target.value)}
                                                        className="table-input phone-part"
                                                        placeholder={isActuallyExample ? '010-1234-5678' : (lang === 'ko' ? '전화번호 입력' : 'Phone Number')}
                                                        style={{ width: '160px', borderRight: '1px solid #eee', background: '#f8f9fa' }}
                                                    />
                                                    <input
                                                        type="text"
                                                        value={lang === 'ko' ? res.noteKo : res.noteEn}
                                                        onChange={e => handleUpdate(actualIndex, lang === 'ko' ? 'noteKo' : 'noteEn', e.target.value)}
                                                        className="table-input"
                                                        placeholder={isActuallyExample ? (lang === 'ko' ? '창가 자리 희망' : 'Wants window seat') : (lang === 'ko' ? '기타 요구사항' : 'Other Requirements')}
                                                    />
                                                </div>
                                            </td>
                                            <td>
                                                <button className="btn-delete" onClick={() => handleDelete(actualIndex)}>
                                                    <Trash2 size={24} />
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {filteredReservations.length === 0 && selectedDate && (
                                    <tr>
                                        <td colSpan={7} style={{ textAlign: 'center', color: '#adb5bd', padding: '20px' }}>
                                            {lang === 'ko' ? '선택한 날짜의 예약이 없습니다.' : 'No reservations for this date.'}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* 알림 섹션 */}
                <section className="dashboard-section alert-section">
                    <h2>{lang === 'ko' ? '긴급 알림 / 재고' : 'Urgent Alerts / Inventory'}</h2>
                    <div className="alert-item warn">
                        <span className="alert-title">{lang === 'ko' ? '재고 부족' : 'Low Inventory'}</span>
                        <p>{lang === 'ko' ? '참다랑어 등살(Akami) 재고가 부족합니다. 추가 발주 확인 바랍니다.' : 'Bluefin Tuna Akami is low on stock. Please check additional orders.'}</p>
                    </div>
                    <div className="alert-item info">
                        <span className="alert-title">{lang === 'ko' ? '공지 사항' : 'Notice'}</span>
                        <p>{lang === 'ko' ? '오후 3시 전 직원 소방 교육이 예정되어 있습니다.' : 'Fire safety training for all staff is scheduled for 3 PM.'}</p>
                    </div>
                </section>

                {/* 업무 체크리스트 */}
                <section className="dashboard-section task-section">
                    <h2>{lang === 'ko' ? '오늘의 주요 업무' : "Today's Main Tasks"}</h2>
                    <ul className="task-list">
                        <li><input type="checkbox" id="task1" defaultChecked /><label htmlFor="task1">{lang === 'ko' ? '오전 식자재 검수 및 선입선출 확인' : 'Inspect morning ingredients & FIFO check'}</label></li>
                        <li><input type="checkbox" id="task2" /><label htmlFor="task2">{lang === 'ko' ? '수족관 수질 체크 및 필터 세척' : 'Check fish tank water quality & clean filter'}</label></li>
                        <li><input type="checkbox" id="task3" /><label htmlFor="task3">{lang === 'ko' ? '홀 소독 및 위생 상태 점검' : 'Sanitize hall & check hygiene status'}</label></li>
                        <li><input type="checkbox" id="task4" /><label htmlFor="task4">{lang === 'ko' ? '금일 예약 건 주방 전달 완료' : "Hand over today's reservations to kitchen"}</label></li>
                    </ul>
                </section>
            </div>
        </div>
    );
};

export default Dashboard;
