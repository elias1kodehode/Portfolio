export default function FormField({
  label,
  name,
  type,
  value,
  onChange,
  required = false,
}) {
  const inputProps = {
    name,
    id: name,
    value,
    required,
    onChange,
    className: "border rounded-md px-3 py-2",
  };
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium" htmlFor={name}>
        {label}
      </label>
      {type === "textarea" ? (
        <textarea {...inputProps} />
      ) : (
        <input type={type} {...inputProps} />
      )}
    </div>
  );
}
