import React from "react";

function TodoList({
  todos,
  deleteTodo,
  toggleTodo,
}) {

  if (!todos.length) {

    return (

      <div
        className="
                text-center
                py-10
                text-gray-500
            "
      >
        No Todos Found
      </div>

    );
  }

  return (

    <div className="space-y-3">

      {todos.map((todo) => (

        <div
          key={todo.id}
          className="
                    bg-white
                    p-4
                    rounded-lg
                    shadow
                    flex
                    justify-between
                    items-center
                "
        >

          <span
            className={`
                            text-lg
                            ${todo.completed
                ? "line-through text-gray-400"
                : "text-black"
              }
                        `}
          >
            {todo.title}
          </span>

          <div className="space-x-2">

            {!todo.completed && (

              <button
                onClick={() =>
                  toggleTodo(
                    todo.id
                  )
                }
                className="
                                bg-green-500
                                text-white
                                px-3
                                py-1
                                rounded
                                hover:bg-green-600
                            "
              >
                Done
              </button>

            )}

            <button
              onClick={() =>
                deleteTodo(
                  todo.id
                )
              }
              className="
                            bg-red-500
                            text-white
                            px-3
                            py-1
                            rounded
                            hover:bg-red-600
                        "
            >
              Delete
            </button>

          </div>

        </div>

      ))}

    </div>

  );
}

export default TodoList;