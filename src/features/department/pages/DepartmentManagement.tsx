import { useDepartment } from "../hooks/useDepartment";
import PageStateHandler from "../../../components/PageStateHandler";
import DepartmentFormModal from "../components/DepartmentFormModal";
import DepartmentPageHeader from "../components/DepartmentPageHeader"
import DepartmentTable from "../components/DepartmentTable";


function DepartmentManagement() {

    const {
        departments,
        isFetching,
        fetchError,
        onEdit,
        onCreate,
        onCancel,
        modalState,
        selectedDept,
        handleFormSubmit,
        throttledToggleStatus
    } = useDepartment();

    return (
        <div className="p-4 lg:p-6 w-full h-full">
            <div className="max-w-4xl">
                <PageStateHandler isLoading={isFetching} error={fetchError}>
                    <DepartmentPageHeader {...{ onCreate }} />
                    <DepartmentTable {...{ departments, throttledToggleStatus, onEdit }} />
                </PageStateHandler>
            </div>
            {
                modalState.isOpen && (
                    <DepartmentFormModal {...{
                        mode: modalState.mode,
                        handleFormSubmit,
                        selectedDept,
                        onCreate,
                        onCancel
                    }} />
                )
            }
        </div>
    )
}

export default DepartmentManagement