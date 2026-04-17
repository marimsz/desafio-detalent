import  EmployeeRow  from "./EmployeeRow"

export default function Table({ employee,search}){
        const filtered = employee.filter((emp)=>(
            `${emp.name} ${emp.job} ${emp.phone}`.toLowerCase().
            includes(search.toLowerCase())
        ))
    

    return(
        <table className="w-full border">
        <thead className="bg-blue-600 text-white">
            <tr>
                <th>Foto</th>
                <th>Nome</th>
                <th>Cargo</th>
                <th>Admissão</th>
                <th>Telefone</th>
            </tr>
        </thead>

        <tbody>
            {filtered.map((emp)=>(
                <EmployeeRow key={emp.id} employee={emp} />
            ))}
        </tbody>

        </table>
    )
}