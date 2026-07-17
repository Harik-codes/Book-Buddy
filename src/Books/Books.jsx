import axios from "axios";
import Search from "../layout/Search";
import { NavLink } from "react-router";

export default function Books({
  books,
  fetchReserves,
  reserves,
  user,
  search,
  setSearch,
  fetchData,
}) {
  const addToReserve = async (book) => {
    try {
      const { data } = await axios.post(
        "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/reservations",
        { bookId: book.id },
        {
          headers: {
            Authorization: `Bearer ${window.localStorage.getItem("token")}`,
          },
        },
      );
      await fetchData();
      await fetchReserves();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Search search={search} setSearch={setSearch} />

      {books.map((book) => {
        return (
          <div key={book.id} className="book-card">
            <img src={book.coverimage} />
            <h2>
              <NavLink to={`/books/${book.id}`}>{book.title}</NavLink>
            </h2>
            <h3>{book.author}</h3>
            <p>{book.description}</p>
            <div>
              {user.id ? (
                book.available ? (
                  <button
                    onClick={() => {
                      addToReserve(book);
                    }}
                  >
                    Reserve Book
                  </button>
                ) : (
                  <button disabled={true}>Reserved</button>
                )
              ) : null}
            </div>
          </div>
        );
      })}
    </>
  );
}
