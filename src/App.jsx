import { useState, useEffect } from "react";
import { Route, Routes } from "react-router";
import Books from "./Books/Books";
import axios from "axios";
import "./app.css";
import Login from "./Auth/Login.jsx";
import Register from "./Auth/Register.jsx";
import AboutMe from "./Books/AboutMe.jsx";
import Layout from "./layout/Layout.jsx";
import Error from "./Books/Error.jsx";
import Book from "./Books/Book.jsx";
import { useNavigate } from "react-router";

function App() {
  const [books, setBooks] = useState([]);
  const [user, setUser] = useState({});
  const [reserves, setReserve] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const fetchData = async () => {
    const { data } = await axios.get(
      "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/books",
    );
    setBooks(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const authenticate = async () => {
    try {
      if (window.localStorage.getItem("token")) {
        const { data } = await axios.get(
          "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/users/me",
          {
            headers: {
              Authorization: `Bearer ${window.localStorage.getItem("token")}`,
            },
          },
        );
        setUser(data);
      }
    } catch (error) {}
  };

  useEffect(() => {
    const checkUser = async () => {
      await authenticate();
    };
    checkUser();
  }, []);

  const fetchReserves = async () => {
    const { data } = await axios.get(
      "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/reservations",
      {
        headers: {
          Authorization: `Bearer ${window.localStorage.getItem("token")}`,
        },
      },
    );
    setReserve(data);
  };

  useEffect(() => {
    if (window.localStorage.getItem("token")) {
      fetchReserves();
    }
  }, []);

  const filteredBooks = books.filter((book) => {
    return book.title.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div>
      <h1
        onClick={() => {
          navigate("/");
        }}
      >
        <img id="logo-image" src="books.png" />
        Book Buddy
      </h1>

      <Routes>
        <Route element={<Layout setUser={setUser} user={user} />}>
          <Route
            index
            element={
              <Books
                fetchData={fetchData}
                books={filteredBooks}
                fetchReserves={fetchReserves}
                reserves={reserves}
                user={user}
                search={search}
                setSearch={setSearch}
              />
            }
          />
          <Route path="/books/:id" element={<Book books={books} />} />
          <Route
            path="/login"
            element={<Login authenticate={authenticate} />}
          />
          <Route
            path="/register"
            element={<Register authenticate={authenticate} />}
          />
          <Route
            path="/aboutme"
            element={
              <AboutMe
                user={user}
                fetchData={fetchData}
                fetchReserves={fetchReserves}
                reserves={reserves}
                setReserve={setReserve}
              />
            }
          />
          <Route path="*" element={<Error />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
