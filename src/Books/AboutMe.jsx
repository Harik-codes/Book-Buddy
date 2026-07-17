import axios from "axios";

export default function AboutMe({
  user,
  reserves,
  setReserve,
  fetchData,
  fetchReserves,
}) {
  const removeFromReserves = async (id) => {
    try {
      await axios.delete(
        `https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/reservations/${id}`,
        {
          headers: {
            Authorization: `Bearer ${window.localStorage.getItem("token")}`,
          },
        },
      );
      setReserve(
        reserves.filter((reserve) => {
          return id !== reserve.id;
        }),
      );
      fetchData();
      fetchReserves();
    } catch (error) {}
  };

  return (
    <>
      <div>
        <h3>
          Welcome {user.firstname} {user.lastname}
        </h3>
        <h3>User ID: {user.id}</h3>
        <h3>Email: {user.email}</h3>
        <h3>List of reserves: </h3>
        {reserves.length > 0 ? (
          reserves.map((reserve) => {
            return (
              <ul key={reserve.id}>
                <li>
                  {reserve.title}
                  <button
                    onClick={() => {
                      removeFromReserves(reserve.id);
                    }}
                  >
                    remove form reserves
                  </button>
                </li>
              </ul>
            );
          })
        ) : (
          <p>no reserves</p>
        )}
      </div>
    </>
  );
}
