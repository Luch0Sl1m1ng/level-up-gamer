const Footer = () => {
  return (
    <footer className="bg-dark text-white text-center py-3">
      <div className="container-fluid">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.854728522338!2d-70.61208942354898!3d-33.42711679631776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662cf7112046897%3A0x67b57c7d41a7d6e4!2sDuoc%20UC%20-%20Sede%20Antonio%20Varas!5e0!3m2!1ses-419!2scl!4v1700000000000!5m2!1ses-419!2scl"
          width="100%" 
          height="300px" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Ubicación Level-Up Gamer"
        ></iframe>
      </div>

      <p className="mt-3">
        &copy; {new Date().getFullYear()} Level-Up Gamer. Todos los derechos reservados.
      </p>
    </footer>
  );
};

export default Footer;