import React from 'react';

const CardProducto = ({ id, imagen, titulo, precioNormal, precioOferta }) => {
  
  const agregarAlCarrito = () => {
    // 1. Obtener carrito actual
    let carrito = [];
    try {
      carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    } catch (e) {
      carrito = []; // Si falla, empezamos de cero
    }

    // 2. Limpieza de precio (Para evitar errores de cálculo)
    // Convertimos "$ 549.990" a el número 549990
    let precioNumerico = 0;
    if (typeof precioOferta === 'string') {
        precioNumerico = parseInt(precioOferta.replace(/\./g, '').replace('$', '').trim());
    } else {
        precioNumerico = precioOferta;
    }

    // 3. Buscar si existe
    const existente = carrito.find(item => item.id === id);

    if (existente) {
      existente.cantidad += 1;
    } else {
      carrito.push({
        id: id,
        titulo: titulo,
        precio: precioNumerico, // Guardamos el número limpio
        imagen: imagen,
        cantidad: 1
      });
    }

    // 4. Guardar
    localStorage.setItem('carrito', JSON.stringify(carrito));
    
    // 5. Aviso visual
    alert(`✅ ${titulo} agregado correctamente.`);
  };

  return (
    <div className="col-12 col-md-6 col-lg-4 mb-4">
      <div className="card h-100 bg-dark text-white border-secondary shadow-sm">
        {/* Imagen centrada y contenida */}
        <div className="bg-white rounded-top d-flex align-items-center justify-content-center" style={{ height: '220px', padding: '10px' }}>
             <img src={imagen} alt={titulo} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
        </div>

        <div className="card-body d-flex flex-column">
          <h5 className="card-title text-center text-primary fw-bold" style={{ fontFamily: 'Orbitron' }}>{titulo}</h5>
          
          <div className="mt-auto text-center">
            <div className="mb-3">
              <span className="text-decoration-line-through text-secondary me-2 small">${precioNormal}</span>
              <span className="fw-bold text-success fs-4">${precioOferta}</span>
            </div>
            <div className="d-grid gap-2">
              <button onClick={agregarAlCarrito} className="btn btn-primary fw-bold">
                Añadir al Carrito 🛒
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardProducto;