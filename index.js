const express = require('express');

const mysql=require("mysql2");
const app = express()
app.use("/css", express.static(__dirname + "/css"));
app.use("/img", express.static(__dirname + "/img"));
app.use("/js", express.static(__dirname + "/js"));

console.log("Variables:", {
  host: process.env.MYSQLHOST,
  port: process.env.MYSQLPORT,
  db: process.env.MYSQLDATABASE,
  user: process.env.MYSQLUSER,
  tienePassword: !!process.env.MYSQLPASSWORD
});

let conexion = mysql.createConnection({
  host: process.env.MYSQLHOST,
  port: process.env.MYSQLPORT,
  database: process.env.MYSQLDATABASE,
  user: process.env.MYSQLUSER,
  password: process.env.MYSQLPASSWORD
});

conexion.connect(function(error){
  if (error) {
    console.log("Error de conexión:", error.message);
    return;
  }
  console.log("Conectado a MySQL");
  conexion.query(`CREATE TABLE IF NOT EXISTS info (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombres VARCHAR(100),
    celular VARCHAR(20),
    correo VARCHAR(100),
    mensaje TEXT
  )`, function(err){
    if (err) console.log("Error creando tabla:", err.message);
    else console.log("Tabla info lista");
  });
});
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended:false}))

app.get('/', function(req, res){
  res.sendFile(__dirname + '/index.html')
})
app.post('/validar', function(req, res){
  const datos=req.body;
  console.log(datos);
  let nombres=datos.nombres;
  let celular=datos.celular;
  let correo=datos.correo;
  let mensaje=datos.mensaje;

  let registrar= "INSERT INTO info (nombres, celular, correo, mensaje) VALUES ('"+nombres+"','"+celular+"','"+correo+"','"+mensaje+"')"
conexion.query(registrar, function(error){
    if (error) {
        throw error;
    }else{
        //console.log("Datos almacenados correctamente");
        res.send(`
            <script>
                alert("Datos enviados correctamente");
                window.location.href="/";
            </script>
            `);
    }
});
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Servidor creado en localhost");
})
