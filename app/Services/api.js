export async function getEmployees() {
    const response = await fetch("http://localhost:3000/employees")

    if (!response.ok) {
        throw new Error("Erro ao buscar funcionarios")
    }

    return response.json()
}