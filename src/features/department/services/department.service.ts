import { api } from "../../../services/api";


export async function getDepartments(signal: AbortSignal) {
    const response = await api.get("hospitals/department", {
        signal
    });
    return response.data;
}