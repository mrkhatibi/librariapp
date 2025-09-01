import Books from "../data/Books.json"
import BookCard from "../modules/BookCard"
function BooksLists({favorites , setFavorites}) {
    const {books} = Books
  console.log(books)
  return (
    <div>
        {books.map((book , index) => (
            <BookCard key={index} book={book} favorites={favorites} setFavorites={setFavorites}/>
        ))}
    </div>
  )
}

export default BooksLists