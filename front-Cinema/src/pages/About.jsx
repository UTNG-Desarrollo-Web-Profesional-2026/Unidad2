import { motion } from 'framer-motion';

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <h1 className="text-3xl font-bold text-gray-800">
        📔 Acerca de MiDiario
      </h1>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-semibold mb-4">¿Qué es MiDiario?</h2>
        <p className="text-gray-600 mb-4">
          MiDiario es una aplicación de diario personal y gestor de tareas que te ayuda
          a organizar tus pensamientos, notas y actividades diarias de manera sencilla
          y visual.
        </p>
        <p className="text-gray-600">
          Con MiDiario puedes crear notas, asignarles categorías y prioridades,
          y visualizarlas en un calendario interactivo para tener un mejor control
          de tus actividades.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <h3 className="text-xl font-semibold mb-3 text-blue-600">✨ Características</h3>
          <ul className="space-y-2 text-gray-600">
            <li>✓ Creación y gestión de notas</li>
            <li>✓ Categorización por temas</li>
            <li>✓ Sistema de prioridades</li>
            <li>✓ Calendario interactivo</li>
            <li>✓ Filtros y búsqueda avanzada</li>
            <li>✓ Interfaz responsive</li>
          </ul>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <h3 className="text-xl font-semibold mb-3 text-green-600">🛠️ Tecnologías</h3>
          <ul className="space-y-2 text-gray-600">
            <li>• React con Vite</li>
            <li>• Tailwind CSS</li>
            <li>• Framer Motion</li>
            <li>• Node.js con Express</li>
            <li>• MySQL</li>
            <li>• Axios</li>
          </ul>
        </motion.div>
      </div>

      <div className="bg-blue-50 rounded-lg shadow-md p-8 text-center">
        <h2 className="text-2xl font-semibold mb-4">¡Comienza a usar MiDiario hoy!</h2>
        <p className="text-gray-600 mb-4">
          Organiza tus ideas, planifica tus tareas y mantén un registro de tu día a día
          de manera fácil y divertida.
        </p>
        <button
          onClick={() => window.location.href = '/notes?new=true'}
          className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
        >
          Crear mi primera nota
        </button>
      </div>
    </motion.div>
  );
};

export default About;