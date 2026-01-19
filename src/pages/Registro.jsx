import Navbar from '../components/organisms/Navbar';
import FormularioRegistro from '../components/organisms/FormularioRegistro';

const Registro = () => {
  return (
    <>
      <Navbar />
      <div className="container mt-5 d-flex justify-content-center">
        <div className="col-12 col-md-6"> {/* Columna centrada */}
          <FormularioRegistro />
        </div>
      </div>
    </>
  );
};
export default Registro;