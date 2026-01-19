const Input = ({ type, name, value, onChange, placeholder }) => {
  return (
    <input 
      type={type} 
      name={name}
      value={value} 
      onChange={onChange}
      className="form-control bg-dark text-white border-secondary"
      placeholder={placeholder}
    />
  );
};
export default Input;