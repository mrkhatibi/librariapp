import BookCard from "../modules/BookCard"
function BooksLists({books , favorites , setFavorites}) {

  return (
    <div>
        {books.map((book , index) => (
            <BookCard key={index} book={book} favorites={favorites} setFavorites={setFavorites}/>
        ))}
    </div>
  )
}

export default BooksLists