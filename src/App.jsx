import { createEffect, createSignal } from "solid-js";
import { getTodos, saveTodos } from "./lib/save";

export default function App() {
  const [loading, setLoading] = createSignal(false);
  const [todos, setTodos] = createSignal([]);
  const [newTodo, setNewTodo] = createSignal("");

  createEffect(() => {
    setLoading(true);
    setTodos(getTodos());
    setLoading(false);
  });

  function handleDeleteTodo(i) {
    setTodos((prev) => {
      return prev.filter((todo, index) => index !== i);
    });
    saveTodos(todos());
  }

  function handleCheckTodo(i) {
    setTodos((prev) => {
      return prev.map((todo, index) =>
        index === i ? { ...todo, completed: !todo.completed } : todo,
      );
    });

    saveTodos(todos());
  }

  function handleNewTodo() {
    setTodos((prev) => {
      if (prev) return [{ completed: false, text: newTodo() }, ...prev];
      else return [{ completed: false, text: newTodo() }];
    });
    setNewTodo("");
    saveTodos(todos());
  }

  if (loading()) {
    return (
      <div className="w-full h-screen flex items-center justify-center text-2xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <main class="w-full h-screen flex flex-col items-center gap-4 p-8 bg-gray-950 text-white">
      <div class="text-xl">👋 ToDo App へようこそ</div>
      <div class="mt-12">
        <div class="flex gap-2">
          <input
            class="w-108 px-4 py-2 rounded bg-gray-800 border border-gray-700 outline-0"
            onChange={(e) => setNewTodo(e.target.value)}
            value={newTodo()}
          />
          <img
            src="/src/assets/keyboard_return.svg"
            alt="Enter Todo"
            className="cursor-pointer"
            onClick={handleNewTodo}
          />
        </div>
        <div class="mt-12">
          {todos().length > 0 ? (
            <For each={todos()}>
              {(todo, i) => (
                <div class="flex justify-between mb-3">
                  <div className="flex gap-2">
                    <input
                      className="cursor-pointer"
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => handleCheckTodo(i())}
                    />
                    <div
                      class={`font-semibold ${todo.completed ? "line-through" : ""}`}
                    >
                      {todo.text}
                    </div>
                  </div>
                  <img
                    src="/src/assets/delete.svg"
                    alt="Delete Todo"
                    className="cursor-pointer"
                    onClick={() => handleDeleteTodo(i())}
                  />
                </div>
              )}
            </For>
          ) : (
            <div class="text-center">No To-Dos to display</div>
          )}
        </div>
      </div>
    </main>
  );
}
