export interface CurrentUserType {
    sub: number;
    email: string;
    role: 'ADMIN' | 'DOCTOR' | 'PATIENT';
}