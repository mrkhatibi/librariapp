import FavBookCard from "../modules/FavBookCard"

function FavoritesList({favorites}) {
  return (
    <div>
        {favorites.map(book=>(
            <FavBookCard book={book}/>
        ))}
    </div>
  )
}

export default FavoritesList