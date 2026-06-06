import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";

import Navbar from "../components/Navbar";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

function Dashboard() {

  const navigate = useNavigate();

  const [todos, setTodos] = useState([]);

  const handleAuthError = () => {

    localStorage.removeItem("token");

    navigate("/");
  };

  const fetchTodos = async () => {

    try {

      const response =
        await API.get("/todos");

      setTodos(response.data);

    } catch (error) {

      console.error(error);

      if (
        error.response?.status === 401
      ) {

        handleAuthError();
      }
    }
  };

  useEffect(() => {

    fetchTodos();

  }, []);

  const addTodo = async (title) => {

    try {

      await API.post(
        "/todos",
        {
          title
        }
      );

      fetchTodos();

    } catch (error) {

      console.error(error);
    }
  };

  const deleteTodo = async (id) => {

    try {

      await API.delete(
        `/todos/${id}`
      );

      fetchTodos();

    } catch (error) {

      console.error(error);
    }
  };

  const toggleTodo = async (id) => {

    try {

      await API.patch(
        `/todos/${id}/complete`
      );

      fetchTodos();

    } catch (error) {

      console.error(error);
    }
  };

  return (

    <>
      <Navbar />

      <div className="max-w-4xl mx-auto mt-8 px-4">

        <div className="bg-white p-6 rounded-xl shadow-md">

          <h1 className="text-3xl font-bold mb-6">
            My Todos
          </h1>

          <TodoForm
            addTodo={addTodo}
          />

          <TodoList
            todos={todos}
            deleteTodo={deleteTodo}
            toggleTodo={toggleTodo}
          />

        </div>

      </div>

    </>
  );
}

export default Dashboard;