import './App.css'

function App() {
  const nombre = "Ángel Daniel";
  const carrera = "Ingeniería en Sistemas";
  const edad = 21;

  const mensaje = edad >= 18 ? "Eres Mayor de edad" : "Eres menor de edad";

  return (
    <div className="contenedor">
      <div className="card">
        <h1>Mi Perfil</h1>

        <img
          src="/imagenes/yo.JPG"
          alt="Mi foto"
          className="foto"
        />

        <p><strong>Nombre:</strong> {nombre}</p>
        <p><strong>Carrera:</strong> {carrera}</p>
        <p><strong>Edad:</strong> {edad}</p>
        <p className="mensaje">{mensaje}</p>
      </div>
    </div>
  );
}

export default App;