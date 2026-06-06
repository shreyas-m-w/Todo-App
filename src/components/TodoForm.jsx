import { useState } from "react";

function TodoForm({ addTodo }) {

  const [title, setTitle] =
    useState("");

  const submitHandler = async (e) => {

    e.preventDefault();

    if (!title.trim()) {
      return;
    }

    await addTodo(title);

    setTitle("");
  };

  return (

    <form
      onSubmit={submitHandler}
      className="flex gap-3 mb-6"
    >

      <input
        type="text"
        placeholder="Enter Todo..."
        value={title}
        onChange={(e) =>
          setTitle(
            e.target.value
          )
        }
        className="
                    flex-1
                    border
                    rounded-lg
                    p-3
                    focus:outline-none
                    focus:ring-2
                    focus:ring-blue-500
                "
      />

      <button
        type="submit"
        className="
                    bg-blue-500
                    text-white
                    px-5
                    rounded-lg
                    hover:bg-blue-600
                "
      >
        Add
      </button>

    </form>

  );
}

export default TodoForm;