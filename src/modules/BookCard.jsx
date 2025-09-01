import { MdOutlineTitle } from "react-icons/md";
import { MdOutlineAccessTime } from "react-icons/md";
import { CiBarcode } from "react-icons/ci";
import { CiBookmarkPlus } from "react-icons/ci";
import { FaPencilAlt } from "react-icons/fa";
import styles from "./BookCard.module.css";
import { FcLike } from "react-icons/fc";
import { FcLikePlaceholder } from "react-icons/fc";

function BookCard({ book, favorites, setFavorites }) {
  const findbook = favorites.find((item) => item.title === book.title);
  const favoriteHandler=(title)=>{
  const findbook = favorites.find((item) => item.title === title);
  if (!findbook){
    setFavorites([...favorites , book])
  }else {
    const newList = favorites.filter(item=>(item.title !== title))
    setFavorites(newList)
  }

  }
  return (
    <div className={styles.container}>
      <div>
        {findbook ? (
          <FcLike onClick={()=>favoriteHandler(book.title)} className={styles.likeicon} size={"35px"} />
        ) : (
          <FcLikePlaceholder onClick={()=>favoriteHandler(book.title)} size={"35px"} className={styles.likeicon} />
        )}
        <h3 className={styles.bookcontent}>
          <MdOutlineTitle color="blue" size={"30px"} />
          {book.title}
        </h3>
        <p className={styles.bookcontent}>
          <MdOutlineAccessTime color="blue" size={"30px"} />
          {book.first_publish_year}
        </p>
        <p className={styles.bookcontent}>
          <CiBarcode color="blue" size={"30px"} />
          {book.isbn}
        </p>
        <h4 className={styles.bookcontent}>
          <CiBookmarkPlus color="blue" size={"30px"} /> {book.subject[0]} ,{" "}
          {book.subject[1]}
        </h4>
        <h4 className={styles.bookcontent}>
          <FaPencilAlt color="blue" size={"30px"} />
          {book.author_name}
        </h4>
      </div>
      <div>
        <img
          className={styles.bookcover}
          src={`https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`}
          alt={book.cover_i}
        />
      </div>
    </div>
  );
}

export default BookCard;
