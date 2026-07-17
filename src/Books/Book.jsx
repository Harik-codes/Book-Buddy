import { useParams } from "react-router";

export default function Book({ books }) {
  const { id } = useParams();
  const singleBook = books.find((book) => {
    return book.id === id * 1;
  });
  if (!singleBook) return <h1>Loading...</h1>;
  return (
    <>
      <h1>{singleBook.title}</h1>
      <img src={singleBook.coverimage} className="book-image" />
      <h1>{singleBook.id}</h1>
      <h1>{singleBook.author}</h1>
      <h1>{singleBook.description}</h1>
    </>
  );
}
