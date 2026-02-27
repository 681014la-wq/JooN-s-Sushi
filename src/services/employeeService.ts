import { db } from './firebase';
import {
    collection, getDocs, doc, updateDoc, setDoc, query, orderBy
} from 'firebase/firestore';
import { Employee, EMPLOYEES } from '../data/employees';

const EMPLOYEES_COLLECTION = 'employees';

export async function getEmployeesFromFirestore(): Promise<Employee[]> {
    try {
        const q = query(collection(db, EMPLOYEES_COLLECTION), orderBy('name'));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            // Firestore에 데이터가 없으면 초기 데이터(src/data/employees.ts)를 업로드
            console.log('초기 직원 데이터를 Firestore에 업로드합니다...');
            await initializeEmployees(EMPLOYEES);
            return EMPLOYEES;
        }

        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as Employee));
    } catch (error) {
        console.error('직원 목록 가져오기 실패:', error);
        return EMPLOYEES; // 실패 시 로컬 기본값 반환
    }
}

async function initializeEmployees(initialData: Employee[]) {
    for (const emp of initialData) {
        await setDoc(doc(db, EMPLOYEES_COLLECTION, emp.id), {
            name: emp.name,
            pin: emp.pin
        });
    }
}

export async function updateEmployeeInFirestore(employeeId: string, updates: Partial<Employee>): Promise<void> {
    const ref = doc(db, EMPLOYEES_COLLECTION, employeeId);
    await updateDoc(ref, updates);
}

export async function addEmployeeToFirestore(name: string, pin: string): Promise<Employee> {
    const id = `emp_${Date.now()}`;
    const newEmp = { id, name, pin };
    await setDoc(doc(db, EMPLOYEES_COLLECTION, id), { name, pin });
    return newEmp;
}

export async function deleteEmployeeFromFirestore(employeeId: string): Promise<void> {
    const { deleteDoc } = await import('firebase/firestore');
    await deleteDoc(doc(db, EMPLOYEES_COLLECTION, employeeId));
}
