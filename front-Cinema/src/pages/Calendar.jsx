import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getNotes, getNotesByDate } from '../services/api';
import NoteCard from '../components/NoteCard';

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [notes, setNotes] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedDateNotes, setSelectedDateNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const data = await getNotes();
      setNotes(data);
    } catch (error) {
      console.error('Error fetching notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    const days = [];
    const startPadding = firstDay.getDay(); // 0 = Domingo
    
    // Días del mes anterior
    for (let i = 0; i < startPadding; i++) {
      const prevDate = new Date(year, month, -i);
      days.unshift({
        date: prevDate,
        isCurrentMonth: false
      });
    }
    
    // Días del mes actual
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push({
        date: new Date(year, month, i),
        isCurrentMonth: true
      });
    }
    
    // Completar para tener 6 filas (42 días)
    while (days.length < 42) {
      const nextDate = new Date(year, month + 1, days.length - lastDay.getDate() - startPadding + 1);
      days.push({
        date: nextDate,
        isCurrentMonth: false
      });
    }
    
    return days;
  };

  const hasNotesOnDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return notes.some(note => note.note_date === dateStr);
  };

  const handleDateClick = async (date) => {
    const dateStr = date.toISOString().split('T')[0];
    setSelectedDate(date);
    try {
      const notesForDate = await getNotesByDate(dateStr);
      setSelectedDateNotes(notesForDate);
    } catch (error) {
      console.error('Error fetching notes for date:', error);
    }
  };

  const changeMonth = (increment) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + increment, 1));
    setSelectedDate(null);
    setSelectedDateNotes([]);
  };

  const days = getDaysInMonth(currentDate);
  const weekDays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">
          📅 Calendario
        </h1>
        <div className="flex space-x-4">
          <button
            onClick={() => changeMonth(-1)}
            className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
          >
            ←
          </button>
          <h2 className="text-xl font-semibold">
            {currentDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}
          </h2>
          <button
            onClick={() => changeMonth(1)}
            className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
          >
            →
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Días de la semana */}
        <div className="grid grid-cols-7 bg-gray-50 border-b">
          {weekDays.map(day => (
            <div key={day} className="py-2 text-center font-semibold text-gray-600">
              {day}
            </div>
          ))}
        </div>

        {/* Grid del calendario */}
        <div className="grid grid-cols-7">
          {days.map((day, index) => {
            const hasNotes = hasNotesOnDate(day.date);
            const isSelected = selectedDate && 
              day.date.toDateString() === selectedDate.toDateString();
            const isToday = day.date.toDateString() === new Date().toDateString();

            return (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                onClick={() => handleDateClick(day.date)}
                className={`
                  p-4 border-b border-r cursor-pointer transition-colors
                  ${day.isCurrentMonth ? 'bg-white' : 'bg-gray-50 text-gray-400'}
                  ${isSelected ? 'bg-blue-50 border-blue-500' : ''}
                  ${isToday ? 'font-bold' : ''}
                  hover:bg-blue-50
                `}
              >
                <div className="flex flex-col items-center">
                  <span>{day.date.getDate()}</span>
                  {hasNotes && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-1"></div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Notas del día seleccionado */}
      {selectedDate && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <h2 className="text-xl font-semibold mb-4">
            Notas del {selectedDate.toLocaleDateString('es-ES', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </h2>
          
          {selectedDateNotes.length === 0 ? (
            <p className="text-gray-500 text-center py-4">
              No hay notas para este día
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {selectedDateNotes.map(note => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onDelete={() => {}}
                  onToggleComplete={() => {}}
                />
              ))}
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default Calendar;