import { useEffect, useState } from "react";
import BooksLists from "../templates/BooksLists";
import FavoritesList from "../templates/FavoritesList";
import styles from "./Home.module.css";
import Search from "../modules/Search";
import Books from "../data/Books.json";
import { FindBook } from "../helpers/FindBook";
function Home() {
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState("");
  const { books } = Books;
  const [showBooks , setShowBooks] = useState(books)
  useEffect(() => {
    const searched = FindBook(books , search)
    if (searched){
        setShowBooks(searched)
    }else {
       setShowBooks(books) 
    }
  }, [search]);
  return (
    <div>
      <Search setSearch={setSearch} search={search}/>
      <div
        className={
          favorites.length ? styles.containerWithFav : styles.container
        }
      >
        <BooksLists
          books={showBooks}
          favorites={favorites}
          setFavorites={setFavorites}
        />
        {favorites.length ? <FavoritesList favorites={favorites} /> : null}
      </div>
    </div>
  );
}

export default Home;
