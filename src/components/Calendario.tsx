import React, { useState } from 'react';
import { Calendar, Clock, BookOpen, FileText, AlertCircle, ChevronDown } from 'lucide-react';
import { Actividad } from '../types';

const Calendario: React.FC = () => {
  const [gradoSeleccionado, setGradoSeleccionado] = useState('');

  const grados = [
    'Preescolar', 'Primero', 'Segundo', 'Tercero', 'Cuarto', 'Quinto',
    'Sexto', 'Séptimo', 'Octavo', 'Noveno', 'Décimo', 'Once'
  ];

  const actividades: Actividad[] = [
    {
      id: 1,
      titulo: "Examen de Matemáticas",
      descripcion: "Evaluación de los temas vistos en el primer periodo: álgebra básica y geometría",
      fecha: "2025-01-20",
      tipo: 'examen',
      materia: 'Matemáticas',
      grado: 'Noveno'
    },
    {
      id: 2,
      titulo: "Entrega de Ensayo",
      descripcion: "Ensayo sobre la independencia de Colombia - mínimo 3 páginas",
      fecha: "2025-01-18",
      tipo: 'entrega',
      materia: 'Ciencias Sociales',
      grado: 'Noveno'
    },
    {
      id: 3,
      titulo: "Laboratorio de Química",
      descripcion: "Práctica sobre reacciones químicas básicas",
      fecha: "2025-01-22",
      tipo: 'tarea',
      materia: 'Química',
      grado: 'Décimo'
    },
    {
      id: 4,
      titulo: "Presentación Oral Inglés",
      descripcion: "Presentación de 5 minutos sobre un tema libre en inglés",
      fecha: "2025-01-25",
      tipo: 'tarea',
      materia: 'Inglés',
      grado: 'Once'
    },
    {
      id: 5,
      titulo: "Feria de Ciencias",
      descripcion: "Participación en la feria anual de ciencias del colegio",
      fecha: "2025-01-30",
      tipo: 'evento',
      grado: 'Todos'
    },
    {
      id: 6,
      titulo: "Examen de Español",
      descripcion: "Evaluación de comprensión lectora y gramática",
      fecha: "2025-01-24",
      tipo: 'examen',
      materia: 'Español',
      grado: 'Octavo'
    },
    {
      id: 7,
      titulo: "Tarea de Biología",
      descripción: "Investigación sobre ecosistemas colombianos",
      fecha: "2025-01-19",
      tipo: 'tarea',
      materia: 'Biología',
      grado: 'Séptimo'
    }
  ];

  const actividadesFiltradas = gradoSeleccionado 
    ? actividades.filter(actividad => actividad.grado === gradoSeleccionado || actividad.grado === 'Todos')
    : [];

  const getIconoTipo = (tipo: string) => {
    switch (tipo) {
      case 'examen':
        return <AlertCircle className="h-5 w-5 text-red-600" />;
      case 'tarea':
        return <BookOpen className="h-5 w-5 text-blue-600" />;
      case 'entrega':
        return <FileText className="h-5 w-5 text-orange-600" />;
      case 'evento':
        return <Calendar className="h-5 w-5 text-purple-600" />;
      default:
        return <Clock className="h-5 w-5 text-gray-600" />;
    }
  };

  const getColorTipo = (tipo: string) => {
    switch (tipo) {
      case 'examen':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'tarea':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'entrega':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'evento':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTipoLabel = (tipo: string) => {
    switch (tipo) {
      case 'examen':
        return 'Examen';
      case 'tarea':
        return 'Tarea';
      case 'entrega':
        return 'Entrega';
      case 'evento':
        return 'Evento';
      default:
        return 'Actividad';
    }
  };

  const getDiasRestantes = (fecha: string) => {
    const hoy = new Date();
    const fechaActividad = new Date(fecha);
    const diferencia = Math.ceil((fechaActividad.getTime() - hoy.getTime()) / (1000 * 3600 * 24));
    
    if (diferencia < 0) return 'Vencido';
    if (diferencia === 0) return 'Hoy';
    if (diferencia === 1) return 'Mañana';
    return `${diferencia} días`;
  };

  const getUrgencia = (fecha: string) => {
    const dias = getDiasRestantes(fecha);
    if (dias === 'Vencido') return 'text-red-600 font-semibold';
    if (dias === 'Hoy' || dias === 'Mañana') return 'text-orange-600 font-semibold';
    if (dias.includes('1 ') || dias.includes('2 ') || dias.includes('3 ')) return 'text-yellow-600 font-medium';
    return 'text-green-600';
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Calendario de Actividades</h1>
        <p className="text-gray-600">Consulta las próximas tareas, exámenes y eventos de tu grado</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <Calendar className="h-6 w-6 text-[#2d6730]" />
          <h2 className="text-xl font-semibold text-gray-900">Selecciona tu Grado</h2>
        </div>

        <div className="relative">
          <select
            value={gradoSeleccionado}
            onChange={(e) => setGradoSeleccionado(e.target.value)}
            className="w-full md:w-64 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2d6730] focus:border-[#2d6730] appearance-none bg-white"
          >
            <option value="">Selecciona un grado</option>
            {grados.map((grado) => (
              <option key={grado} value={grado}>
                {grado}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {!gradoSeleccionado ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Selecciona tu grado</h3>
          <p className="text-gray-600">Elige tu grado académico para ver las actividades programadas</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Actividades para {gradoSeleccionado}
            </h2>
            <div className="text-sm text-gray-600">
              {actividadesFiltradas.length} actividad{actividadesFiltradas.length !== 1 ? 'es' : ''} próxima{actividadesFiltradas.length !== 1 ? 's' : ''}
            </div>
          </div>

          {actividadesFiltradas.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
              <BookOpen className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No hay actividades programadas</h3>
              <p className="text-gray-600">No tienes actividades próximas para este grado</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {actividadesFiltradas
                .sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime())
                .map((actividad) => (
                  <div
                    key={actividad.id}
                    className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        {getIconoTipo(actividad.tipo)}
                        <div>
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getColorTipo(actividad.tipo)}`}>
                            {getTipoLabel(actividad.tipo)}
                          </span>
                          {actividad.materia && (
                            <span className="ml-2 text-sm text-gray-600">
                              {actividad.materia}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-600">
                          {new Date(actividad.fecha).toLocaleDateString('es-CO', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </div>
                        <div className={`text-sm font-medium ${getUrgencia(actividad.fecha)}`}>
                          {getDiasRestantes(actividad.fecha)}
                        </div>
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {actividad.titulo}
                    </h3>

                    <p className="text-gray-700">
                      {actividad.descripcion}
                    </p>
                  </div>
                ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Calendario;