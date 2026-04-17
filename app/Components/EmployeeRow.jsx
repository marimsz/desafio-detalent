export default function EmployeeRow({employee}) {
    return (
        <tr className="border-b text-center">
            <td>
                <img  
                  src={employee.image}
                  className="w-10 h-10 roundend-full mx-auto"
                />
            </td>

            <td>{employee.name}</td>
            <td>{employee.job}</td>
            <td>{employee.admission_date}</td>
            <td>{employee.phone}</td>
        </tr>
    )
}