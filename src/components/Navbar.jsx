import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const userName =
    localStorage.getItem(
      "userName"
    );

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    localStorage.removeItem("email");

    navigate("/");
  };

  return (

    <nav
      className="
            bg-blue-600
            text-white
            px-6
            py-4
            flex
            justify-between
            items-center
        "
    >

      <h1
        className="
                text-2xl
                font-bold
            "
      >
        Todo App
      </h1>

      <div
        className="
                flex
                items-center
                gap-4
            "
      >

        <span>
          Welcome,
          {" "}
          {userName}
        </span>

        <button
          onClick={logout}
          className="
                    bg-red-500
                    px-4
                    py-2
                    rounded-lg
                    hover:bg-red-600
                "
        >
          Logout
        </button>

      </div>

    </nav>

  );
}

export default Navbar;