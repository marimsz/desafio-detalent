'use client'

import { useEffect, useState } from "react";
import { getEmployees } from "./Services/api";
import SearchInput from "./components/SearchInput";
import Table from "./components/Table";

export default function Home() {
 
    const [employee, setEmployee] = useState([]);
    const [search, setSearch] = useState("");

  useEffect(()=>{
    getEmployees().then(setEmployee)
  },[])


  return (
   <main>
    <SearchInput search={search} setSearch={setSearch}/>
    <Table employee={employee} search={search}/>
   </main>
  );
}
