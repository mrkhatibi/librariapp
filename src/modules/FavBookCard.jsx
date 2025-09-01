import { MdOutlineTitle } from "react-icons/md";
import styles from "./BookCard.module.css";
import { CiBookmarkPlus } from "react-icons/ci";
function FavBookCard({ book }) {
  return (
    <div className={styles.favBooksContainer}>
      <div>
        <h3 className={styles.bookcontent}>
          <MdOutlineTitle color="blue" size={"30px"} />
          {book.title}
        </h3>
        <h4 className={styles.bookcontent}>
          <CiBookmarkPlus color="blue" size={"30px"} /> {book.subject[0]} ,{" "}
          {book.subject[1]}
        </h4>
      </div>
      <div>
        <img
          className={styles.favbookcover}
          src={`https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`}
          alt={book.cover_i}
        />
      </div>
    </div>
  );
}

export default FavBookCard;
