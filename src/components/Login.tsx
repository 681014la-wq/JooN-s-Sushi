import React, { useState, useEffect } from 'react';
import { Employee, OWNER_PIN } from '../data/employees';
import { getEmployeesFromFirestore, updateEmployeeInFirestore, addEmployeeToFirestore, deleteEmployeeFromFirestore } from '../services/employeeService';
import { Trash2, Plus } from 'lucide-react';
import './Login.css';

interface LoginProps {
    onLogin: (employee: Employee, sessionId: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
    const [pin, setPin] = useState('');
    const [error, setError] = useState('');
    const [isAdminMode, setIsAdminMode] = useState(false);
    const [adminStep, setAdminStep] = useState<'auth' | 'list'>('auth');
    const [loading, setLoading] = useState(true);

    const [newEmpName, setNewEmpName] = useState('');
    const [newEmpPin, setNewEmpPin] = useState('');

    useEffect(() => {
        const fetchEmps = async () => {
            const data = await getEmployeesFromFirestore();
            setEmployees(data);
            setLoading(false);
        };
        fetchEmps();
    }, []);

    const handleNumpad = (digit: string) => {
        if (pin.length < 4) setPin(p => p + digit);
    };

    const handleDeletePin = () => setPin(p => p.slice(0, -1));

    const handleLogin = async () => {
        if (!selectedEmployee) return;
        if (pin.length < 4) { setError('PIN 4자리를 입력하세요.'); return; }
        if (pin !== selectedEmployee.pin) {
            setError('PIN이 틀렸습니다.');
            setPin('');
            return;
        }
        setError('');
        const tempSessionId = `${selectedEmployee.id}_${Date.now()}`;
        onLogin(selectedEmployee, tempSessionId);
    };

    const handleAdminAuth = () => {
        if (pin === OWNER_PIN) {
            setAdminStep('list');
            setPin('');
            setError('');
        } else {
            setError('관리자 비밀번호가 틀렸습니다.');
            setPin('');
        }
    };

    const handleUpdateEmployee = async (id: string, name: string, newPin: string) => {
        try {
            await updateEmployeeInFirestore(id, { name, pin: newPin });
            setEmployees(prev => prev.map(e => e.id === id ? { ...e, name, pin: newPin } : e));
            alert('변경되었습니다.');
        } catch (err) {
            alert('저장 실패: ' + err);
        }
    };

    const handleAddEmployee = async () => {
        if (!newEmpName || newEmpPin.length < 4) {
            alert('이름과 PIN 4자리를 입력하세요.');
            return;
        }
        try {
            const newEmp = await addEmployeeToFirestore(newEmpName, newEmpPin);
            setEmployees(prev => [...prev, newEmp].sort((a, b) => a.name.localeCompare(b.name)));
            setNewEmpName('');
            setNewEmpPin('');
            alert('추가되었습니다.');
        } catch (err) {
            alert('추가 실패: ' + err);
        }
    };

    const handleDeleteEmployee = async (id: string, name: string) => {
        if (!window.confirm(`${name} 직원을 삭제하시겠습니까?`)) return;
        try {
            await deleteEmployeeFromFirestore(id);
            setEmployees(prev => prev.filter(e => e.id !== id));
        } catch (err) {
            alert('삭제 실패: ' + err);
        }
    };

    const handleSelectEmployee = (emp: Employee) => {
        setSelectedEmployee(emp);
        setPin('');
        setError('');
    };

    const handleBack = () => {
        setSelectedEmployee(null);
        setIsAdminMode(false);
        setAdminStep('auth');
        setPin('');
        setError('');
    };

    if (loading) return <div className="login-screen"><div className="login-card">로딩 중...</div></div>;

    return (
        <div className="login-screen">
            <div className="login-card">
                <div className="login-logo">
                    <span className="login-logo-text">JooN's Sushi</span>
                    <span className="login-subtitle">직원 로그인</span>
                </div>

                {isAdminMode ? (
                    adminStep === 'auth' ? (
                        <div className="pin-screen">
                            <button className="back-btn" onClick={handleBack}>← 뒤로</button>
                            <p className="login-prompt">관리자 비밀번호 입력</p>
                            <div className="pin-display">
                                {Array.from({ length: 4 }).map((_, i) => (
                                    <div key={i} className={`pin-dot ${i < pin.length ? 'filled' : ''}`} />
                                ))}
                            </div>
                            {error && <p className="pin-error">{error}</p>}
                            <div className="numpad">
                                {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((key, idx) => (
                                    <button
                                        key={idx}
                                        className={`numpad-btn ${key === '' ? 'numpad-empty' : ''}`}
                                        onClick={() => {
                                            if (key === '⌫') handleDeletePin();
                                            else if (key !== '') handleNumpad(key);
                                        }}
                                        disabled={key === ''}
                                    >
                                        {key}
                                    </button>
                                ))}
                            </div>
                            <button className="login-confirm-btn" onClick={handleAdminAuth} disabled={pin.length < 4}>관리자 확인</button>
                        </div>
                    ) : (
                        <div className="admin-list">
                            <button className="back-btn" onClick={handleBack}>← 뒤로</button>
                            <h3>직원 및 PIN 관리</h3>

                            <div className="admin-add-form">
                                <input type="text" placeholder="이름" value={newEmpName} onChange={e => setNewEmpName(e.target.value)} />
                                <input type="text" placeholder="PIN" value={newEmpPin} onChange={e => setNewEmpPin(e.target.value)} maxLength={4} />
                                <button className="add-btn" onClick={handleAddEmployee}><Plus size={16} /></button>
                            </div>

                            <div className="admin-scroll">
                                {employees.map(emp => (
                                    <AdminEmployeeRow
                                        key={emp.id}
                                        employee={emp}
                                        onSave={handleUpdateEmployee}
                                        onDelete={handleDeleteEmployee}
                                    />
                                ))}
                            </div>
                        </div>
                    )
                ) : !selectedEmployee ? (
                    <div className="employee-grid">
                        <p className="login-prompt">본인 이름을 선택하세요</p>
                        <div className="employee-btns-container">
                            <div className="employee-btns">
                                {employees.map(emp => (
                                    <button key={emp.id} className="employee-btn" onClick={() => handleSelectEmployee(emp)}>
                                        <span className="employee-icon">👤</span>
                                        <span>{emp.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                        <button className="admin-entry-btn" onClick={() => setIsAdminMode(true)}>⚙️ 관리자 설정</button>
                    </div>
                ) : (
                    <div className="pin-screen">
                        <button className="back-btn" onClick={handleBack}>← 뒤로</button>
                        <p className="login-prompt"><strong>{selectedEmployee.name}</strong> — PIN 입력</p>
                        <div className="pin-display">
                            {Array.from({ length: 4 }).map((_, i) => (
                                <div key={i} className={`pin-dot ${i < pin.length ? 'filled' : ''}`} />
                            ))}
                        </div>
                        {error && <p className="pin-error">{error}</p>}
                        <div className="numpad">
                            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((key, idx) => (
                                <button
                                    key={idx}
                                    className={`numpad-btn ${key === '' ? 'numpad-empty' : ''}`}
                                    onClick={() => {
                                        if (key === '⌫') handleDeletePin();
                                        else if (key !== '') handleNumpad(key);
                                    }}
                                    disabled={key === ''}
                                >
                                    {key}
                                </button>
                            ))}
                        </div>
                        <button className="login-confirm-btn" onClick={handleLogin} disabled={pin.length < 4}>입장하기 →</button>
                    </div>
                )}
            </div>
        </div>
    );
};

const AdminEmployeeRow: React.FC<{
    employee: Employee;
    onSave: (id: string, name: string, pin: string) => void;
    onDelete: (id: string, name: string) => void;
}> = ({ employee, onSave, onDelete }) => {
    const [name, setName] = useState(employee.name);
    const [pin, setPin] = useState(employee.pin);
    const isChanged = name !== employee.name || pin !== employee.pin;

    return (
        <div className="admin-emp-row">
            <input type="text" value={name} onChange={e => setName(e.target.value)} className="admin-input-name" />
            <input type="text" value={pin} onChange={e => setPin(e.target.value)} className="admin-input-pin" maxLength={4} />
            <button className="admin-save-btn" disabled={!isChanged} onClick={() => onSave(employee.id, name, pin)}>저장</button>
            <button className="admin-del-btn" onClick={() => onDelete(employee.id, employee.name)}><Trash2 size={16} /></button>
        </div>
    );
};

export default Login;
