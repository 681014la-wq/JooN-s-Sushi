// Firebase 설정
// Firebase Console > 프로젝트 설정 > 웹 앱의 firebaseConfig 값을 여기에 입력하세요
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyPlaceholderKeyReplaceWithYours",
    authDomain: "flutter-ai-playground-97ed0.firebaseapp.com",
    projectId: "flutter-ai-playground-97ed0",
    storageBucket: "flutter-ai-playground-97ed0.appspot.com",
    messagingSenderId: "000000000000",
    appId: "1:000000000000:web:000000000000000000000"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
