export interface Department {
    departmentId: string;
    departmentName: string;
    departmentStatus: 'ACTIVE' | 'INACTIVE';
    departmentDesc: string | null;
    doctorCount: string;
}