import { HOSPITAL_ADMIN_PERMISSIONS } from "../../../constants/permissions";
import { usePermission } from "../../../hooks/usePermission";


interface DepartmentHeaderProps {
    onCreate: () => void;
}

function DepartmentPageHeader({ onCreate }: DepartmentHeaderProps) {
    const { hasPermission } = usePermission();
    const canManageDepartment = hasPermission(HOSPITAL_ADMIN_PERMISSIONS.DEPARTMENT.MANAGE);

    return (
        <div
            className="p-3 pt-4 pb-6 lg:p-6 mb-4 rounded-xl border
               border-slate-200 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04)]
               flex flex-col gap-4 sm:flex-row sm:items-center justify-between"
        >
            <div className="min-w-0">
                <h2 className="text-base lg:text-lg font-semibold text-slate-800">
                    Departments
                </h2>

                <p className="text-xs lg:text-sm text-slate-500 mt-1">
                    7 active departments
                </p>
            </div>

            {canManageDepartment && (
                <button
                    type="button"
                    onClick={onCreate}
                    className="flex gap-2 text-[13px] font-semibold text-white
                       bg-primary rounded-lg items-center justify-center
                       px-4 py-[10px] hover:opacity-90
                       transition-colors duration-200 ease-in-out"
                >
                    + New Department
                </button>
            )}
        </div>
    )
}

export default DepartmentPageHeader