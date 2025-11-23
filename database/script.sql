use tarea1_distribuidas;
CREATE TABLE concesionario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    direccion VARCHAR(150),
    descripcion TEXT
);

CREATE TABLE auto (
    id INT AUTO_INCREMENT PRIMARY KEY,
    marca VARCHAR(100) NOT NULL,
    modelo VARCHAR(100) NOT NULL,
    placa VARCHAR(20) UNIQUE NOT NULL,
    concesionario_id INT,
    FOREIGN KEY (concesionario_id) REFERENCES concesionario(id)
);