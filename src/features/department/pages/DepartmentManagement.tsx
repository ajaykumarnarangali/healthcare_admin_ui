import DepartmentPageHeader from "../components/DepartmentPageHeader"
import DepartmentTable from "../components/DepartmentTable"
import { useDepartment } from "../hooks/useDepartment"


function DepartmentManagement() {

    const { departments } = useDepartment();

    return (
        <div className="p-4 lg:p-6 w-full h-full">
            <div className="max-w-4xl">
                <DepartmentPageHeader />
                <DepartmentTable {...{ departments }} />
            </div>
        </div>
    )
}

export default DepartmentManagement