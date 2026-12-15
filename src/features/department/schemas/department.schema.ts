import zod from "zod";

export const deptBaseSchema = zod.object({
    name: zod
        .string()
        .trim()
        .transform(value => value === "" ? undefined : value)
        .pipe(
            zod.string()
                .min(1, "Department name must be at least 5 characters")
                .max(100, "Department name cannot exceed 100 characters")
                .optional()
        )
        .optional(),

    description: zod
        .string()
        .trim()
        .transform(value => value === "" ? undefined : value)
        .pipe(
            zod.string()
                .min(10, "Description must be at least 10 characters")
                .optional()
        )
        .optional(),

    status: zod
        .enum(["ACTIVE", "INACTIVE"])
        .default("ACTIVE")

}).strict();

export function getDeptSchema(mode: "create" | "edit") {
    return deptBaseSchema.superRefine((data, ctx) => {
        if (mode === "create") {
            const requiredFields = [
                { field: "name", label: "Department name" },
                { field: "description", label: "Department description" },
                { field: "status", label: "Department status" }
            ] as const;

            for (const { field, label } of requiredFields) {
                if (!data[field]) {
                    ctx.addIssue({
                        code: "custom",
                        path: [field],
                        message: `${label} is required`,
                    });
                }
            }
        }
    });
}

export const departmentInitFormData: DeptFormInput = {
    name: "",
    description: "",
    status: "ACTIVE"
};

export type DeptFormInput = zod.input<typeof deptBaseSchema>;
export type DeptFormOutput = zod.output<typeof deptBaseSchema>;