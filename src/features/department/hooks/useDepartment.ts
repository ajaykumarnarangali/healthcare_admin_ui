import { useCallback, useEffect, useState } from "react";
import type { Department } from "../types/department";
import * as departmentService from "../services/department.service";
import { getApiErrorMessage } from "../../../utils/getApiErrorMessage";
import { throttle } from "../../../utils/formhelper";

import { toast } from "sonner";


export function useDepartment() {

    const [departments, setDepartments] = useState<Department[]>([]);
    const [isFetching, setFetching] = useState<boolean>(true);
    const [fetchError, setFetchError] = useState<string | null>(null);

    const [selectedDept, setSelectDept] = useState<Department | null>(null);
    const [modalState, setModalState] = useState<{
        isOpen: boolean;
        mode: "create" | "edit";
    }>({
        isOpen: false,
        mode: "create"
    });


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

    async function onToggleStatus(department: Department) {
        try {
            const res = await departmentService.toggleStatus(department.departmentId, department.departmentStatus);
            if (res.success) {
                setDepartments((prev) => {
                    return prev.map((dept) => {
                        return dept.departmentId === department.departmentId
                            ? { ...dept, departmentStatus: res.data.status }
                            : dept;
                    });
                });
            }
        } catch (error) {
            toast.error(getApiErrorMessage(error));
        }
    }

    const throttledToggleStatus = useCallback(
        throttle<(department: Department) => Promise<void>>(
            onToggleStatus,
            2000,
            () => toast.info("Please wait before trying again.")
        ),
        []
    );

    function onEdit(department: Department) {
        setSelectDept(department);
        setModalState({
            isOpen: true,
            mode: "edit"
        });
    }

    function onCreate() {
        setSelectDept(null);
        setModalState({
            isOpen: true,
            mode: "create"
        });
    }

    function onCancel() {
        setSelectDept(null);
        setModalState({
            isOpen: false,
            mode: "create"
        })
    }

    return {
        departments,
        isFetching,
        fetchError,
        onEdit,
        onCreate,
        onCancel,
        modalState,
        throttledToggleStatus
    }
}