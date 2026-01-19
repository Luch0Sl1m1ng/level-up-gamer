import Navbar from '../components/organisms/Navbar'; // Ajusta la ruta si es necesario
import Footer from '../components/organisms/Footer';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <Navbar />
      
      {/* SECCIÓN HERO (BANNER PRINCIPAL) */}
      <div className="container-fluid p-0">
        <div 
          className="d-flex flex-column justify-content-center align-items-center text-center text-white" 
          style={{ 
            backgroundColor: '#000', 
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80")', // Imagen de fondo gamer genérica
            backgroundSize: 'cover', 
            backgroundPosition: 'center', 
            minHeight: '80vh',
            borderBottom: '4px solid #1E90FF'
          }}
        >
          <h1 className="display-2 fw-bold mb-3" style={{ fontFamily: 'Orbitron', textShadow: '0 0 20px #1E90FF' }}>
            LEVEL-UP <span className="text-primary">GAMER</span>
          </h1>
          <p className="lead mb-4 fs-3">Tu próxima aventura comienza con el mejor equipo.</p>
          <div className="d-flex gap-3">
            <Link to="/categorias" className="btn btn-primary btn-lg px-5 fw-bold rounded-pill shadow-lg">
              VER PRODUCTOS
            </Link>
            <Link to="/registro" className="btn btn-outline-light btn-lg px-5 fw-bold rounded-pill">
              UNIRSE AL CLAN
            </Link>
          </div>
        </div>
      </div>

      {/* SECCIÓN DE BENEFICIOS (ICONOS) */}
      <div className="container py-5">
        <div className="row text-center text-white">
          <div className="col-md-4 mb-4">
            <div className="p-4 border border-secondary rounded bg-dark">
              <h3 className="text-neon-green mb-3">🚀 Envíos Rápidos</h3>
              <p>Despachos a todo Chile en menos de 48 horas.</p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="p-4 border border-secondary rounded bg-dark">
              <h3 className="text-neon-green mb-3">🛡️ Garantía Gamer</h3>
              <p>Protección total para tus consolas y accesorios.</p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="p-4 border border-secondary rounded bg-dark">
              <h3 className="text-neon-green mb-3">💳 Pago Seguro</h3>
              <p>Transacciones encriptadas y seguras.</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Home;