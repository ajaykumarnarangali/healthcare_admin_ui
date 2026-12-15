
interface DepartmentModalProps {
  mode: "create" | "edit"
  onCancel: () => void;
}
function DepartmentFormModal({ mode, onCancel }: DepartmentModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <form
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
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="departmentName"
              className="text-xs font-semibold text-slate-600"
            >
              Department Name <span className="text-red-500">*</span>
            </label>

            <input
              id="departmentName"
              type="text"
              placeholder="e.g. Cardiology"
              className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-700 outline-none transition focus:border-[#1a5276] focus:ring-2 focus:ring-[#1a5276]/10"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="description"
              className="text-xs font-semibold text-slate-600"
            >
              Description
            </label>

            <textarea
              id="description"
              rows={3}
              placeholder="Brief description"
              className="w-full resize-y rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#1a5276] focus:ring-2 focus:ring-[#1a5276]/10"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="status"
              className="text-xs font-semibold text-slate-600"
            >
              Status
            </label>

            <select
              id="status"
              defaultValue="ACTIVE"
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-[#1a5276] focus:ring-2 focus:ring-[#1a5276]/10"
            >
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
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
            className="rounded-lg bg-[#1a5276] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#154462]"
          >
            {mode === "create" ? "Create Department" : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default DepartmentFormModal;