import { api } from "../../../services/api";
import type { DeptFormOutput } from "../schemas/department.schema";


export async function getDepartments(signal: AbortSignal) {
    const response = await api.get("hospitals/department", {
        signal
    });
    return response.data;
}

export async function toggleStatus(deptId: string, status: 'ACTIVE' | 'INACTIVE') {
    const response = await api.patch(`hospitals/department/${deptId}`, {
        status: status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'
    });

    return response.data;
}

export async function createDepartment(payload: DeptFormOutput) {
    const response = await api.post("hospitals/department", payload);

    return response.data;
}

export async function updateDepartment(deptId: string, payload: DeptFormOutput) {
    const response = await api.patch(`hospitals/department/${deptId}`, payload);
    
    return response.data;
}