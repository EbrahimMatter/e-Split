export default function InputField({
  label,
  id,
  type,
  name,
  disabled = false,
  value,
  onChange,
}) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input
        onChange={onChange}
        value={value}
        name={name}
        id={id}
        type={type}
        disabled={disabled}
      />
    </>
  );
}
