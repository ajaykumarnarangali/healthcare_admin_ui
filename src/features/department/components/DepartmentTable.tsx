import { type Department } from "../types/department";
import { IconEdit, IconPower } from "../../../components/Icons";

interface DepartmentTableProps {
  departments: Department[];
  // onEdit: (department: Department) => void;
  throttledToggleStatus: (department: Department) => void;
}

function DepartmentTable({
  departments,
  // onEdit,
  throttledToggleStatus
}: DepartmentTableProps) {

  return (
    <div className="w-full overflow-x-auto py-6">
      <table className="w-full min-w-[800px] text-left border-slate-300 border">
        <thead>
          <tr className="border-b border-slate-200">
            <th className="px-4 py-4 text-xs font-semibold text-slate-600">
              Department
            </th>
            <th className="px-4 py-4 text-xs font-semibold text-slate-600">
              Description
            </th>
            <th className="px-4 py-4 text-xs font-semibold text-slate-600 text-center">
              Doctors
            </th>
            <th className="px-4 py-4 text-xs font-semibold text-slate-600 text-center">
              Status
            </th>
            <th className="px-4 py-4 text-xs font-semibold text-slate-600 text-center">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {departments.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-4 py-12 text-center">
                <p className="text-sm font-medium text-slate-600">
                  No departments found
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Your hospital may be inactive, or no departments
                  have been created yet.
                </p>
              </td>
            </tr>
          ) : (
            departments.map((department) => (
              <tr
                key={department.departmentId}
                className="border-b border-slate-200 bg-white hover:bg-slate-50/70 transition-colors"
              >
                <td className="px-4 py-4">
                  <span className="text-xs font-semibold text-slate-800">
                    {department.departmentName}
                  </span>
                </td>

                <td className="px-4 py-4">
                  <span className="text-xs text-slate-600">
                    {department.departmentDesc || "-"}
                  </span>
                </td>

                <td className="px-4 py-4 text-xs text-slate-600 text-center">
                  {department.doctorCount}
                </td>

                <td className="px-4 py-4 text-center">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold ${department.departmentStatus === "ACTIVE"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-red-50 text-red-600"
                      }`}
                  >
                    {department.departmentStatus === "ACTIVE"
                      ? "Active"
                      : "Inactive"}
                  </span>
                </td>

                <td className="px-4 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      type="button"
                      title="Edit Department"
                      // onClick={() => onEdit(department)}
                      className="p-2 rounded-md text-slate-600 hover:bg-[#e0f1f4] transition-colors"
                    >
                      <IconEdit className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      title={
                        department.departmentStatus === "ACTIVE"
                          ? "Deactivate Department"
                          : "Activate Department"
                      }
                      onClick={() => throttledToggleStatus(department)}
                      className={`p-2 rounded-md transition-colors ${department.departmentStatus === "ACTIVE"
                        ? "text-red-500 hover:bg-red-50"
                        : "text-emerald-600 hover:bg-emerald-50"
                        }`}
                    >
                      <IconPower className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default DepartmentTable;
