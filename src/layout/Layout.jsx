import Nav from "./Nav";
import { Outlet } from "react-router";

export default function Layout({ setUser, user }) {
  return (
    <>
      <Nav setUser={setUser} user={user} />
      <div>
        <Outlet />
      </div>
    </>
  );
}
