export default function Search({ search, setSearch }) {
  return (
    <>
      <input
        className="search"
        type="text"
        placeholder="Search Book..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
        }}
      />
    </>
  );
}
