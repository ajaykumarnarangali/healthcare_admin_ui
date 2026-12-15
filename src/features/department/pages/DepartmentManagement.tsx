import PageStateHandler from "../../../components/PageStateHandler";
import DepartmentPageHeader from "../components/DepartmentPageHeader"
import DepartmentTable from "../components/DepartmentTable"
import { useDepartment } from "../hooks/useDepartment"


function DepartmentManagement() {

    const {
        departments,
        isFetching,
        fetchError,
        throttledToggleStatus
    } = useDepartment();

    return (
        <div className="p-4 lg:p-6 w-full h-full">
            <div className="max-w-4xl">
                <PageStateHandler isLoading={isFetching} error={fetchError}>
                    <DepartmentPageHeader />
                    <DepartmentTable {...{ departments, throttledToggleStatus }} />
                </PageStateHandler>
            </div>
        </div>
    )
}

export default DepartmentManagement