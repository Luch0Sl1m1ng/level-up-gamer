import { useState } from 'react';
import Campo from '../molecules/Campo'; // Importamos la molécula
import Boton from '../atoms/Boton';     // Importamos el átomo

const FormularioRegistro = () => {
  // Estado inicial vacío
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    password: '',
    edad: ''
  });

  const [errores, setErrores] = useState({});

  // Función para capturar lo que escribe el usuario
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // VALIDACIONES (Tal cual pide el PDF)
  const validar = () => {
    let erroresTemp = {};

    // 1. Nombre requerido
    if (!form.nombre.trim()) {
      erroresTemp.nombre = "El nombre es obligatorio.";
    }

    // 2. Email válido (comprobación simple de arroba)
    if (!form.email.includes('@')) {
      erroresTemp.email = "Ingresa un correo válido.";
    }

    // 3. Password mínimo 6 caracteres
    if (form.password.length < 6) {
      erroresTemp.password = "La contraseña debe tener al menos 6 caracteres.";
    }

    // 4. REQUISITO FORMA B: Mayor de 18 años
    if (!form.edad || parseInt(form.edad) < 18) {
      erroresTemp.edad = "Debes ser mayor de 18 años para registrarte.";
    }

    setErrores(erroresTemp);
    // Si no hay errores (objeto vacío), retorna true
    return Object.keys(erroresTemp).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validar()) {
      // Éxito: Simulación simple con alert
      alert("¡Registro Exitoso! Bienvenido a Level-Up Gamer.");
      console.log("Datos enviados:", form);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border border-primary rounded bg-black">
      <h3 className="text-center text-primary mb-4" style={{ fontFamily: 'Orbitron' }}>
        REGISTRO GAMER
      </h3>
      
      {/* Usamos las Moléculas */}
      <Campo label="Nombre Completo" type="text" name="nombre" value={form.nombre} onChange={handleChange} error={errores.nombre} />
      <Campo label="Correo Electrónico" type="email" name="email" value={form.email} onChange={handleChange} error={errores.email} />
      <Campo label="Edad" type="number" name="edad" value={form.edad} onChange={handleChange} error={errores.edad} />
      <Campo label="Contraseña" type="password" name="password" value={form.password} onChange={handleChange} error={errores.password} />

      {/* Usamos el Átomo */}
      <Boton text="CREAR CUENTA" type="submit" />
    </form>
  );
};

export default FormularioRegistro;