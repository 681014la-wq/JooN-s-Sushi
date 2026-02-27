// 직원 목록 및 PIN 설정
// 오너가 여기서 직원 이름과 PIN을 변경하세요

export interface Employee {
    id: string;
    name: string;
    pin: string;
}

export const EMPLOYEES: Employee[] = [
    { id: 'emp1', name: '직원 1', pin: '1111' },
    { id: 'emp2', name: '직원 2', pin: '2222' },
    { id: 'emp3', name: '직원 3', pin: '3333' },
    { id: 'emp4', name: '직원 4', pin: '4444' },
    { id: 'emp5', name: '직원 5', pin: '5555' },
    { id: 'emp6', name: '직원 6', pin: '6666' },
    { id: 'emp7', name: '직원 7', pin: '7777' },
    { id: 'emp8', name: '직원 8', pin: '8888' },
    { id: 'emp9', name: '직원 9', pin: '9999' },
    { id: 'emp10', name: '직원 10', pin: '1010' },
];

export const OWNER_PIN = '2233';
export const SESSION_DURATION_DAYS = 7;
export const SESSION_KEY = 'joon_employee_session_v1';
