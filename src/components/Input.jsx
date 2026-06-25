export default function Input({
  name,
  label = "",
  password = false,
  width = 108 * 4,
}) {
  return (
    <div class="flex flex-col">
      <label for={name}>{label}</label>
      <input
        type={`${password ? "password" : ""}`}
        style={{ width: `${width}px` }}
        class="w-108 px-4 py-2 rounded bg-gray-800 border border-gray-700 outline-0"
        name={name}
      />
    </div>
  );
}
