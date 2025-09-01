import { useState } from "react"
import BooksLists from "../templates/BooksLists"
import FavoritesList from "../templates/FavoritesList"
import styles from "./Home.module.css"
function Home() {
    const [favorites , setFavorites] = useState([])
  return (
    <div className={favorites.length ? styles.containerWithFav  :styles.container}>
        <BooksLists favorites={favorites} setFavorites={setFavorites}/>
        {favorites.length ? <FavoritesList favorites={favorites} /> : null}
    </div>
  )
}

export default Home