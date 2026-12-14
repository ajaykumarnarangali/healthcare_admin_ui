import { useEffect, useState } from "react";
import type { Department } from "../types/department";
import * as departmentService from "../services/department.service";
import { getApiErrorMessage } from "../../../utils/getApiErrorMessage";


export function useDepartment() {

    const [departments, setDepartments] = useState<Department[]>([]);
    const [isFetching, setFetching] = useState<boolean>(true);
    const [fetchError, setFetchError] = useState<string | null>(null);

    async function getDepartments(signal: AbortSignal) {
        setFetchError(null);
        try {
            const res = await departmentService.getDepartments(signal);
            if (signal.aborted) return;

            if (res.success) {
                setDepartments(res.data);
            }
        } catch (error) {
            if (signal.aborted) return;
            setFetchError(getApiErrorMessage(error));
        } finally {
            if (!signal.aborted) {
                setFetching(false);
            }
        }
    }

    useEffect(() => {
        const controller = new AbortController();
        getDepartments(controller.signal);

        return () => controller.abort();
    }, []);

    return {
        departments,
        isFetching,
        fetchError
    }
}