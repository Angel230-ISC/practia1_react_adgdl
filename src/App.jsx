import './App.css'

function App() {
  const nombre = "Ángel Daniel";
  const carrera = "Ingeniería en Sistemas";
  const edad = 21;
  const color = "#ffffff";

  const mensaje = edad >= 18 ? "Eres Mayor de edad" : "Eres menor de edad";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
      }}
    >
      <div
        style={{
          backgroundColor: color,
          padding: "30px",
          borderRadius: "20px",
          width: "320px",
          textAlign: "center",
          boxShadow: "0px 8px 20px rgba(0,0,0,0.25)",
          border: "1px solid rgba(255,255,255,0.2)",
        }}
      >
        <h1
          style={{
            color: "#4a4a4a",
            marginBottom: "20px",
          }}
        >
          Mi Perfil
        </h1>

        <img
          src="/imagenes/yo.JPG"
          alt="Mi foto"
          style={{
            width: "150px",
            height: "150px",
            borderRadius: "50%",
            objectFit: "cover",
            marginBottom: "15px",
            border: "4px solid #667eea",
          }}
        />

        <p style={{ color: "#333", fontSize: "16px" }}>
          <strong>Nombre:</strong> {nombre}
        </p>

        <p style={{ color: "#333", fontSize: "16px" }}>
          <strong>Carrera:</strong> {carrera}
        </p>

        <p style={{ color: "#333", fontSize: "16px" }}>
          <strong>Edad:</strong> {edad}
        </p>

        <p
          style={{
            marginTop: "15px",
            color: "#764ba2",
            fontWeight: "bold",
            fontSize: "17px",
          }}
        >
          {mensaje}
        </p>
      </div>
    </div>
  );
}

export default App;