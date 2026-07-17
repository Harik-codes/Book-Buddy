import { NavLink } from "react-router";

export default function Nav({ setUser, user }) {
  const logOut = () => {
    setUser({});
    window.localStorage.removeItem("token");
  };
  return (
    <>
      <nav>
        <NavLink to="/">home</NavLink>

        {user.id ? (
          <>
            <NavLink to="/aboutme">aboutme</NavLink>
            <NavLink
              to="/"
              onClick={() => {
                logOut();
              }}
            >
              logout
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/login">login</NavLink>
            <NavLink to="/register">register</NavLink>
          </>
        )}
      </nav>
    </>
  );
}
