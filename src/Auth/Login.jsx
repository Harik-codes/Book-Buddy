import axios from "axios";
import { useNavigate } from "react-router";

export default function Login({ authenticate }) {
  const navigate = useNavigate();
  const login = async (formData) => {
    const email = formData.get("email");
    const password = formData.get("password");
    const user = {
      email,
      password,
    };
    try {
      const { data } = await axios.post(
        "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/users/login",
        user,
      );
      window.localStorage.setItem("token", data.token);
      await authenticate();
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <h4>Please Login</h4>
      <form action={login}>
        <label>
          Email:
          <input type="email" name="email" required />
        </label>
        <label>
          Password:
          <input type="password" name="password" required />
        </label>
        <button type="submit">login</button>
      </form>
    </>
  );
}
