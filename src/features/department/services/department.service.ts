import { api } from "../../../services/api";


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