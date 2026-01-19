import { useState } from 'react';
import Campo from '../molecules/Campo';
import Boton from '../atoms/Boton';

const FormularioRegistro = () => {

  const [form, setForm] = useState({
    nombre: '',
    email: '',
    password: '',
    edad: ''
  });

  const [errores, setErrores] = useState({});


  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const validar = () => {
    let erroresTemp = {};


    if (!form.nombre.trim()) {
      erroresTemp.nombre = "El nombre es obligatorio.";
    }

    if (!form.email.includes('@')) {
      erroresTemp.email = "Ingresa un correo válido.";
    }

    if (form.password.length < 6) {
      erroresTemp.password = "La contraseña debe tener al menos 6 caracteres.";
    }

    if (!form.edad || parseInt(form.edad) < 18) {
      erroresTemp.edad = "Debes ser mayor de 18 años para registrarte.";
    }

    setErrores(erroresTemp);
    return Object.keys(erroresTemp).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validar()) {
      alert("¡Registro Exitoso! Bienvenido a Level-Up Gamer.");
      console.log("Datos enviados:", form);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border border-primary rounded bg-black">
      <h3 className="text-center text-primary mb-4" style={{ fontFamily: 'Orbitron' }}>
        REGISTRO GAMER
      </h3>
      
      <Campo label="Nombre Completo" type="text" name="nombre" value={form.nombre} onChange={handleChange} error={errores.nombre} />
      <Campo label="Correo Electrónico" type="email" name="email" value={form.email} onChange={handleChange} error={errores.email} />
      <Campo label="Edad" type="number" name="edad" value={form.edad} onChange={handleChange} error={errores.edad} />
      <Campo label="Contraseña" type="password" name="password" value={form.password} onChange={handleChange} error={errores.password} />

      <Boton text="CREAR CUENTA" type="submit" />
    </form>
  );
};

export default FormularioRegistro;