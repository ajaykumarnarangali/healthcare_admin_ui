import type { Department } from "../types/department";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  departmentInitFormData, getDeptSchema,
  type DeptFormInput, type DeptFormOutput
} from "../schemas/department.schema";
import { useEffect } from "react";

interface DepartmentModalProps {
  mode: "create" | "edit";
  selectedDept: Department | null;
  handleFormSubmit: (
    mode: "create" | "edit",
    data: DeptFormOutput,
    dirtyFields: Partial<Record<keyof DeptFormOutput, boolean>>
  ) => void;
  onCancel: () => void;
}
function DepartmentFormModal({ mode, selectedDept, handleFormSubmit, onCancel }: DepartmentModalProps) {

  const defaultValues = mode === "edit" ? {
    name: selectedDept?.departmentName ?? "",
    description: selectedDept?.departmentDesc ?? "",
    status: selectedDept?.departmentStatus ?? "ACTIVE"
  } : departmentInitFormData;

  const deptSchema = getDeptSchema(mode);

  const {
    register: registerField,
    handleSubmit,
    reset,
    formState: { errors, dirtyFields, isSubmitting }
  } = useForm<DeptFormInput, undefined, DeptFormOutput>({
    resolver: zodResolver(deptSchema),
    defaultValues: defaultValues
  });

  useEffect(() => {
    reset(
      mode === "edit" && selectedDept
        ? {
          name: selectedDept.departmentName,
          description: selectedDept.departmentDesc ?? "",
          status: selectedDept.departmentStatus
        }
        : departmentInitFormData
    );
  }, [mode, selectedDept, reset]);

  const inputClass = `h-[42px] w-full px-3 border rounded-lg outline-none text-xs
    bg-white border-slate-200 text-slate-700
    focus:border-[#1a5276] focus:ring-2 focus:ring-[#1a5276]/10`;

  const getErrorInputClass = (hasError: boolean) =>
    `${inputClass} ${hasError ? "border-red-500 focus:ring-red-500/10" : ""}`;


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <form
        onSubmit={handleSubmit((data) => { handleFormSubmit(mode, data, dirtyFields) })}
        className="w-full max-w-[440px] rounded-xl bg-white p-5 shadow-xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-800">
            {mode === "create" ? "New Department" : "Edit Department"}
          </h2>

          <button
            type="button"
            title="Close"
            onClick={onCancel}
            className="text-lg leading-none text-slate-400 transition-colors hover:text-slate-700"
          >
            &times;
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="departmentName" className="text-xs uppercase font-semibold text-slate-600">
              Department Name <span className="text-red-500">*</span>
            </label>

            <input
              id="departmentName"
              type="text"
              {...registerField("name")}
              placeholder="e.g. Cardiology"
              aria-invalid={!!errors.name}
              className={`${getErrorInputClass(!!errors.name)} placeholder:text-xs`}
            />

            {errors.name && (
              <p className="text-xs text-red-600" role="alert">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="description" className="text-xs uppercase font-semibold text-slate-600">
              Description
            </label>

            <textarea
              id="description"
              rows={3}
              {...registerField("description")}
              placeholder="Brief description"
              aria-invalid={!!errors.description}
              className={`w-full resize-y rounded-lg border px-3 py-2.5 text-xs text-slate-700 outline-none transition focus:border-[#1a5276] focus:ring-2 focus:ring-[#1a5276]/10 placeholder:text-xs ${errors.description
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
                : "border-slate-200"
                }`}
            />

            {errors.description && (
              <p className="text-xs text-red-600" role="alert">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="status" className="text-xs uppercase font-semibold text-slate-600">
              Status
            </label>

            <select
              id="status"
              {...registerField("status")}
              aria-invalid={!!errors.status}
              className={getErrorInputClass(!!errors.status)}
            >
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>

            {errors.status && (
              <p className="text-xs text-red-600" role="alert">
                {errors.status.message}
              </p>
            )}
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-[#1a5276] px-4 py-2.5 text-xs font-semibold text-white transition
                     hover:bg-[#154462] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting
              ? "Processing..."
              : mode === "create"
                ? "Create Department"
                : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default DepartmentFormModal;