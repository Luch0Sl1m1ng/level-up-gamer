import Navbar from '../components/organisms/Navbar';
import Footer from '../components/organisms/Footer';
import CardProducto from '../components/molecules/CardProducto';

const Categorias = () => {

  const productos = [
    { id: 1, titulo: "PS5 Consola", precioNormal: "600.000", precioOferta: "549.990", img: "https://via.placeholder.com/300?text=PS5" },
    { id: 2, titulo: "Xbox Series X", precioNormal: "550.000", precioOferta: "499.990", img: "https://via.placeholder.com/300?text=Xbox" },
    { id: 3, titulo: "Nintendo Switch", precioNormal: "300.000", precioOferta: "259.990", img: "https://via.placeholder.com/300?text=Switch" },
    { id: 4, titulo: "Silla Gamer", precioNormal: "150.000", precioOferta: "129.990", img: "https://via.placeholder.com/300?text=Silla" },
    { id: 5, titulo: "Audífonos Razer", precioNormal: "80.000", precioOferta: "59.990", img: "https://via.placeholder.com/300?text=Headset" },
    { id: 6, titulo: "Teclado Mecánico", precioNormal: "90.000", precioOferta: "75.990", img: "https://via.placeholder.com/300?text=Teclado" },
  ];

  return (
    <>
      <Navbar /> 

      <div className="container mt-5">
        <div className="row">
          

          <div className="col-md-3 mb-4">
            <div className="card p-3">
              <h4 className="mb-3">Filtrar por</h4>
              <div className="accordion" id="accordionFiltros">
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne">
                      Categorías
                    </button>
                  </h2>
                  <div id="collapseOne" className="accordion-collapse collapse show">
                    <div className="accordion-body">
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" id="cat1" />
                        <label className="form-check-label" htmlFor="cat1">Consolas</label>
                      </div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" id="cat2" />
                        <label className="form-check-label" htmlFor="cat2">Accesorios</label>
                      </div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" id="cat3" />
                        <label className="form-check-label" htmlFor="cat3">Juegos</label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>


          <div className="col-md-9">
            <h2 className="mb-4" style={{ fontFamily: 'Orbitron' }}>Nuestros Productos</h2>
            <div className="row">

              {productos.map((prod) => (
                <CardProducto 
                  key={prod.id}
                  id={prod.id}
                  titulo={prod.titulo}
                  precioNormal={prod.precioNormal}
                  precioOferta={prod.precioOferta}
                  imagen={prod.img}
                />
              ))}
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Categorias;