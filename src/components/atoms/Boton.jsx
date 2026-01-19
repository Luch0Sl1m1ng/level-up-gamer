const Boton = ({ text, type = "button", onClick }) => {
  return (
    <button type={type} onClick={onClick} className="btn btn-outline-success w-100 mt-3">
      {text}
    </button>
  );
};
export default Boton;