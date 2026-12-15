/**
 * Maps API response data to the form's initial state.
 * Excluded keys are skipped, and specified date fields are formatted as YYYY-MM-DD.
 * Missing response values fall back to their corresponding initial values.
 */
export function mapResponseToInitialState<
    T extends Record<string, unknown>,
    R extends object
>(
    initialValues: T,
    responseValues: R,
    excludedKeys: (keyof T)[] = [],
    dateKeys: (keyof T)[] = []
): T {
    const response = responseValues as Record<string, unknown>;

    return Object.keys(initialValues).reduce(
        (acc, key) => {
            const formKey = key as keyof T;

            if (excludedKeys.includes(formKey)) return acc;

            let value = response[key] ?? initialValues[formKey];

            if (dateKeys.includes(formKey) && typeof value === "string" && value) {
                value = value.slice(0, 10);
            }

            acc[formKey] = value as T[keyof T];

            return acc;
        },
        { ...initialValues }
    );
}


/**
 * Creates FormData from the provided object.
 * "all"   - Includes all valid fields.
 * "dirty" - Includes only modified fields.
 * fileKeys - Specifies fields that should be appended as files.
 */
export function createFormData<T extends Record<string, unknown>>(
    data: T,
    type: "all" | "dirty",
    dirtyFields?: Partial<Record<keyof T, boolean>>,
    fileKeys: (keyof T)[] = []
): FormData {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
        if (type === "dirty" && !dirtyFields?.[key as keyof T]) {
            return;
        }

        if (value === undefined || value === null || value === "") return;

        if (fileKeys.includes(key as keyof T)) {
            if (value instanceof FileList && value.length > 0) {
                formData.append(key, value[0]);
            }
            return;
        }

        formData.append(key, String(value));
    });

    return formData;
}


export function isFormDataEmpty(formData: FormData): boolean {
    let isEmpty = true;

    formData.forEach(() => {
        isEmpty = false;
    });

    return isEmpty;
}

/**
 * Creates a payload from the provided object.
 * "all"   - Includes all valid fields.
 * "dirty" - Includes only modified fields.
 */
export function createPayload<T extends Record<string, unknown>>(
    data: T,
    type: "all" | "dirty",
    dirtyFields?: Partial<Record<keyof T, boolean>>
): Partial<T> {
    const payload: Partial<T> = {};

    Object.entries(data).forEach(([key, value]) => {
        if (type === "dirty" && !dirtyFields?.[key as keyof T]) {
            return;
        }

        if (value === undefined) return;

        payload[key as keyof T] = value as T[keyof T];
    });

    return payload;
}

export function isPayloadEmpty(payload: Record<string, unknown>): boolean {
    return Object.keys(payload).length === 0;
}

/**
 * Throttles function execution by allowing only one call
 * within the specified delay. Subsequent calls are ignored
 * and trigger the onThrottle callback until the delay expires.
- func: T – The callback function to execute (e.g., API call).
- delay: number – The time interval in milliseconds between allowed executions.
- onThrottle: () => void – Callback executed when a call is blocked because the throttle interval hasn't expired.
 */
export function throttle<T extends (...args: any[]) => any>(
    func: T,
    delay: number,
    onThrottle: () => void
) {
    let start: number | null = null;

    return function (...args: Parameters<T>) {
        const currentTimeStamp = Date.now();
        if (start !== null && currentTimeStamp - start < delay) {
            onThrottle();
            return;
        }

        if (start === null) {
            func(...args);
            start = Date.now();

            setTimeout(() => {
                start = null;
            }, delay);
        }
    };
}