import axios from "axios";
import { useNavigate } from "react-router";

export default function Register({ authenticate }) {
  const navigate = useNavigate();
  const register = async (formdata) => {
    const firstname = formdata.get("fName");
    const lastname = formdata.get("lName");
    const email = formdata.get("email");
    const password = formdata.get("password");

    const user = {
      firstname,
      lastname,
      email,
      password,
    };
    try {
      const { data } = await axios.post(
        "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/users/register",
        user,
      );
      window.localStorage.setItem("token", data.token);
      await authenticate();
      console.log(data);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <form action={register}>
        <label>
          First Name:
          <input type="text" name="fName" />
        </label>
        <label>
          Last Name:
          <input type="text" name="lName" />
        </label>
        <label>
          Email:
          <input type="email" name="email" required />
        </label>
        <label>
          Password:
          <input type="password" name="password" required />
        </label>
        <button type="submit">register</button>
      </form>
    </>
  );
}
