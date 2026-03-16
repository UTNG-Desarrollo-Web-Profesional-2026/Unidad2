-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS midiario;
USE midiario;

-- Crear la tabla de notas
CREATE TABLE IF NOT EXISTS notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT,
  category ENUM('personal', 'trabajo', 'estudio', 'salud', 'otros') DEFAULT 'personal',
  priority ENUM('baja', 'media', 'alta') DEFAULT 'media',
  note_date DATE NOT NULL,
  completed BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertar algunos datos de ejemplo
INSERT INTO notes (title, content, category, priority, note_date, completed) VALUES
('Reunión con el equipo', 'Preparar presentación para la reunión de mañana', 'trabajo', 'alta', CURDATE(), false),
('Comprar víveres', 'Leche, huevos, pan y frutas', 'personal', 'media', DATE_ADD(CURDATE(), INTERVAL 1 DAY), false),
('Estudiar JavaScript', 'Repasar promesas y async/await', 'estudio', 'alta', CURDATE(), true),
('Ir al gimnasio', 'Rutina de pierna', 'salud', 'baja', DATE_ADD(CURDATE(), INTERVAL 2 DAY), false),
('Leer libro', 'Terminar el capítulo 5', 'personal', 'baja', DATE_ADD(CURDATE(), INTERVAL 3 DAY), false);

-- Verificar los datos insertados
SELECT * FROM notes;