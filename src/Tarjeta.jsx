function Tarjeta({ nombre, carrera, edad, imagen }) {
  const mensaje = edad >= 18 ? "Mayor de edad" : "Menor de edad";

  return (
    <div className="card">
      <h1>Mi perfil</h1>

      <img
        src={imagen}
        alt="foto"
        className="foto"
      />

      <p><strong>Nombre:</strong> {nombre}</p>
      <p><strong>Carrera:</strong> {carrera}</p>
      <p><strong>Edad:</strong> {edad}</p>
      <p className="mensaje">{mensaje}</p>
    </div>
  );
}

export default Tarjeta;