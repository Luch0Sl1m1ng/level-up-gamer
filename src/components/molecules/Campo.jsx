import Input from '../atoms/Input';

const Campo = ({ label, type, name, value, onChange, error }) => {
  return (
    <div className="mb-3">
      <label className="form-label text-info fw-bold">{label}</label>
      <Input 
        type={type} 
        name={name} 
        value={value} 
        onChange={onChange} 
      />
      {/* Si hay error, mostramos un texto rojo pequeño */}
      {error && <small className="text-danger">{error}</small>}
    </div>
  );
};
export default Campo;