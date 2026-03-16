import { useEffect } from 'react';

const TestTailwind = () => {
  useEffect(() => {
    // Verificar si las clases de Tailwind están disponibles
    const testDiv = document.createElement('div');
    testDiv.className = 'bg-blue-600';
    document.body.appendChild(testDiv);
    
    const bgBlueColor = window.getComputedStyle(testDiv).backgroundColor;
    console.log('Color de bg-blue-600:', bgBlueColor);
    
    document.body.removeChild(testDiv);
  }, []);

  return (
    <div>
      {/* Versión con estilos inline (siempre funciona) */}
      <div style={{
        backgroundColor: '#2563eb',
        color: 'white',
        padding: '1rem',
        borderRadius: '0.5rem',
        boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
        maxWidth: '42rem',
        margin: '2rem auto'
      }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
          🔵 Esto SIEMPRE se ve azul (estilos inline)
        </h1>
        <p style={{ marginTop: '0.5rem' }}>
          Los estilos inline siempre funcionan porque van directamente en el elemento.
        </p>
      </div>

      {/* Versión con clases de Tailwind (puede no funcionar) */}
      <div className="max-w-md mx-auto mt-8 p-4 border-2 border-red-500">
        <h2 className="text-xl font-bold text-red-600">
          ⚠️ Área de prueba de Tailwind
        </h2>
        
        <div className="mt-4 space-y-2">
          <div className="bg-blue-600 text-white p-2 rounded">
            Este texto debería ser azul con fondo blanco
          </div>
          
          <button className="bg-green-500 hover:bg-green-700 text-white px-4 py-2 rounded">
            Botón que debería ser verde
          </button>
          
          <div className="flex gap-2 mt-4">
            <span className="bg-red-500 w-8 h-8 rounded-full"></span>
            <span className="bg-yellow-500 w-8 h-8 rounded-full"></span>
            <span className="bg-purple-500 w-8 h-8 rounded-full"></span>
          </div>
        </div>
      </div>

      {/* Instrucciones */}
      <div className="mt-8 p-4 bg-gray-100 rounded">
        <h3 className="font-bold">📋 Debug Info:</h3>
        <p>Abre la consola (F12) y mira los mensajes</p>
        <p>Revisa que el archivo CSS se esté cargando en la pestaña "Network"</p>
      </div>
    </div>
  );
};

export default TestTailwind;