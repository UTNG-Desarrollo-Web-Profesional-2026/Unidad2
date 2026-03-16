import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const NoteCard = ({ note, onDelete, onToggleComplete }) => {
  const navigate = useNavigate();
  
  const priorityColors = {
    baja: 'bg-green-100 text-green-800',
    media: 'bg-yellow-100 text-yellow-800',
    alta: 'bg-red-100 text-red-800'
  };
  
  const categoryColors = {
    personal: 'bg-purple-100 text-purple-800',
    trabajo: 'bg-blue-100 text-blue-800',
    estudio: 'bg-indigo-100 text-indigo-800',
    salud: 'bg-green-100 text-green-800',
    otros: 'bg-gray-100 text-gray-800'
  };

  const handleClick = (e) => {
    if (!e.target.closest('button')) {
      navigate(`/note/${note.id}`);
    }
  };

  // Determinar si está completada (maneja tanto boolean como 0/1)
  const isCompleted = note.completed === true || note.completed === 1;

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      whileTap={{ scale: 0.98 }}
      className={`bg-white rounded-lg shadow-md p-6 cursor-pointer transition-shadow hover:shadow-xl ${
        isCompleted ? 'opacity-75' : ''
      }`}
      onClick={handleClick}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className={`text-lg font-semibold ${isCompleted ? 'line-through text-gray-500' : ''}`}>
          {note.title}
        </h3>
        <div className="flex space-x-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleComplete(note.id, !isCompleted);
            }}
            className={`p-1 rounded-full hover:bg-gray-100 ${
              isCompleted ? 'text-green-600' : 'text-gray-400'
            }`}
          >
            {isCompleted ? '✓' : '○'}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(note.id);
            }}
            className="p-1 text-red-600 rounded-full hover:bg-red-50"
          >
            ✕
          </button>
        </div>
      </div>
      
      <p className="text-gray-600 mb-4 line-clamp-3">
        {note.content}
      </p>
      
      <div className="flex flex-wrap gap-2 mb-3">
        <span className={`px-2 py-1 rounded-full text-xs ${categoryColors[note.category] || categoryColors.otros}`}>
          {note.category}
        </span>
        <span className={`px-2 py-1 rounded-full text-xs ${priorityColors[note.priority] || priorityColors.media}`}>
          {note.priority}
        </span>
      </div>
      
      <div className="flex justify-between items-center text-sm text-gray-500">
        <span>📅 {new Date(note.note_date).toLocaleDateString()}</span>
        {isCompleted && <span className="text-green-600">Completada</span>}
      </div>
    </motion.div>
  );
};

export default NoteCard;