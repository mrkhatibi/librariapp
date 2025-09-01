import styles from "./Search.module.css"
function Search({ search,setSearch}) {
  return (
    <div className={styles.searchBox}>
        <h3>Search Your Book Name :</h3>
        <input type="text" placeholder="Book Name" value={search} onChange={(e)=>setSearch(e.target.value)} />
    </div>
  )
}

export default Search