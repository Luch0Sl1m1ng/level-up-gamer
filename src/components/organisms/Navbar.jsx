import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    // CAMBIO CLAVE: Quitamos 'bg-body-tertiary' y pusimos 'bg-black navbar-dark'
    <nav className="navbar navbar-expand-lg navbar-dark bg-black border-bottom border-primary sticky-top">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
           {/* Aquí iría el logo si lo tuvieras, por ahora texto gamer */}
           <span className="fs-3 fw-bold text-white" style={{ fontFamily: 'Orbitron' }}>
             LEVEL-UP <span className="text-primary">GAMER</span>
           </span>
        </Link>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTopContent">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarTopContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link text-white" to="/">Inicio</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/categorias">Categorías</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/registro">Registro</Link>
            </li>
            <li className="nav-item ms-3">
               <Link to="/carrito" className="btn btn-outline-primary position-relative">
                  🛒 <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">0</span>
               </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;