export function FindBook (books , search) {
    return books.filter((book) =>
      book.title.toLowerCase().includes(search.toLowerCase().trim())
    );
}