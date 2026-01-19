import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/organisms/Navbar';
import Footer from '../components/organisms/Footer';

const Carrito = () => {
  const [carrito, setCarrito] = useState([]);
  const [total, setTotal] = useState(0);

  // Cargar carrito
  useEffect(() => {
    try {
      const datos = JSON.parse(localStorage.getItem('carrito')) || [];
      setCarrito(datos);
      calcularTotal(datos);
    } catch (error) {
      setCarrito([]);
    }
  }, []);

  const calcularTotal = (productos) => {
    const suma = productos.reduce((acc, item) => acc + (Number(item.precio) * item.cantidad), 0);
    setTotal(suma);
  };

  const eliminarProducto = (id) => {
    const nuevoCarrito = carrito.filter(item => item.id !== id);
    setCarrito(nuevoCarrito);
    localStorage.setItem('carrito', JSON.stringify(nuevoCarrito));
    calcularTotal(nuevoCarrito);
  };

  const vaciarCarrito = () => {
    localStorage.removeItem('carrito');
    setCarrito([]);
    setTotal(0);
  };

  return (
    <>
      <Navbar />

      {/* CONTENEDOR OSCURO */}
      <div className="container mt-5 mb-5" style={{ minHeight: '60vh' }}>
        
        <h2 className="mb-4 text-center text-primary text-uppercase" style={{ fontFamily: 'Orbitron' }}>
          🛒 Tu Inventario
        </h2>

        {carrito.length === 0 ? (
          // ESTADO VACÍO (OSCURO)
          <div className="text-center py-5 border border-secondary rounded bg-dark">
            <h1 className="display-1">🕸️</h1>
            <h3 className="text-white mt-3">Tu carrito está vacío</h3>
            <p className="text-secondary">Parece que aún no has elegido tu equipamiento.</p>
            <Link to="/categorias" className="btn btn-outline-primary btn-lg mt-3 fw-bold">
              IR A LA TIENDA
            </Link>
          </div>
        ) : (
          // ESTADO CON PRODUCTOS
          <div className="row">
            <div className="col-lg-8">
              <div className="card bg-dark border-secondary mb-3">
                <div className="table-responsive">
                  {/* TABLA OSCURA BOOTSTRAP */}
                  <table className="table table-dark table-hover mb-0 align-middle text-center">
                    <thead>
                      <tr className="text-primary">
                        <th>Producto</th>
                        <th>Precio</th>
                        <th>Cant.</th>
                        <th>Subtotal</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {carrito.map((prod) => (
                        <tr key={prod.id}>
                          <td>
                            <div className="d-flex align-items-center justify-content-start ms-3">
                              <img 
                                src={prod.imagen} 
                                alt={prod.titulo} 
                                className="rounded bg-white p-1 me-3"
                                style={{ width: '50px', height: '50px', objectFit: 'contain' }} 
                              />
                              <span className="text-white fw-bold d-none d-sm-block">{prod.titulo}</span>
                            </div>
                          </td>
                          <td className="text-white">${prod.precio.toLocaleString('es-CL')}</td>
                          <td>
                            <span className="badge bg-primary fs-6">{prod.cantidad}</span>
                          </td>
                          <td className="fw-bold text-success">
                            ${(prod.precio * prod.cantidad).toLocaleString('es-CL')}
                          </td>
                          <td>
                            <button 
                              onClick={() => eliminarProducto(prod.id)} 
                              className="btn btn-sm btn-outline-danger"
                              title="Eliminar"
                            >
                              X
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <button onClick={vaciarCarrito} className="btn btn-link text-secondary text-decoration-none">
                <i className="bi bi-trash"></i> Vaciar todo el carrito
              </button>
            </div>

            {/* TOTALES (TARJETA NEÓN) */}
            <div className="col-lg-4 mt-4 mt-lg-0">
              <div className="card bg-black border-primary text-white shadow-lg">
                <div className="card-header bg-transparent border-primary text-center">
                  <h4 className="m-0 text-primary" style={{fontFamily: 'Orbitron'}}>RESUMEN</h4>
                </div>
                <div className="card-body">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-secondary">Subtotal</span>
                    <span>${total.toLocaleString('es-CL')}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-3">
                    <span className="text-secondary">Envío</span>
                    <span className="text-success">Gratis</span>
                  </div>
                  <hr className="border-secondary" />
                  <div className="d-flex justify-content-between fs-3 fw-bold mb-4">
                    <span className="text-white">Total</span>
                    <span className="text-primary">${total.toLocaleString('es-CL')}</span>
                  </div>
                  
                  <div className="d-grid gap-2">
                    <button 
                      onClick={() => alert("¡Transacción Completada! GG WP.")} 
                      className="btn btn-primary btn-lg fw-bold"
                      style={{boxShadow: '0 0 10px #1E90FF'}}
                    >
                      PAGAR AHORA
                    </button>
                    <Link to="/categorias" className="btn btn-outline-light btn-sm mt-2">
                      Seguir comprando
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default Carrito;