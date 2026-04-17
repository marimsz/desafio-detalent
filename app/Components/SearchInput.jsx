export default function SearchInput({search, setSearch}){

    return(
        <input type="text"
        placeholder="Pesquisar..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        className="border p-2 rounded w-full mb-4"
        />
    )
}