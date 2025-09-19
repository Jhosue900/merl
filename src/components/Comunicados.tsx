import React from 'react';
import { Calendar, FileText, Clock, Info } from 'lucide-react';
import { Comunicado } from '../types';

const Comunicados: React.FC = () => {
  const comunicados: Comunicado[] = [
    {
      id: 1,
      titulo: "Inicio del segundo periodo académico",
      contenido: "Estimados padres de familia y estudiantes, les informamos que el segundo periodo académico iniciará el próximo lunes 15 de enero. Por favor asegúrense de que los estudiantes tengan todos los materiales necesarios.",
      fecha: "2025-01-10",
      tipo: 'informacion'
    },
    {
      id: 2,
      titulo: "Circular: Reunión de padres de familia",
      contenido: "Se convoca a todos los padres de familia a la reunión programada para el día viernes 19 de enero a las 6:00 PM en el auditorio principal. Tema: Proyecto educativo institucional 2025.",
      fecha: "2025-01-08",
      tipo: 'circular'
    },
    {
      id: 3,
      titulo: "Horario de evaluaciones finales",
      contenido: "Las evaluaciones finales del primer periodo se realizarán del 22 al 26 de enero según el siguiente horario: Lunes - Matemáticas, Martes - Español, Miércoles - Ciencias, Jueves - Sociales, Viernes - Inglés.",
      fecha: "2025-01-05",
      tipo: 'horario'
    },
    {
      id: 4,
      titulo: "Suspensión de clases por festividades",
      contenido: "Informamos que no habrá clases el día lunes 29 de enero debido a las festividades locales. Las actividades académicas se reanudarán el martes 30 de enero normalmente.",
      fecha: "2025-01-03",
      tipo: 'informacion'
    }
  ];

  const getIcon = (tipo: string) => {
    switch (tipo) {
      case 'circular':
        return <FileText className="h-5 w-5 text-[#2d6730]" />;
      case 'horario':
        return <Clock className="h-5 w-5 text-[#2d6730]" />;
      default:
        return <Info className="h-5 w-5 text-[#2d6730]" />;
    }
  };

  const getTipoLabel = (tipo: string) => {
    switch (tipo) {
      case 'circular':
        return 'Circular';
      case 'horario':
        return 'Horario';
      default:
        return 'Información';
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Comunicados Oficiales</h1>
        <p className="text-gray-600">Mantente informado con las últimas noticias y anuncios del colegio</p>
      </div>

      <div className="space-y-6">
        {comunicados.map((comunicado) => (
          <div
            key={comunicado.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                {getIcon(comunicado.tipo)}
                <div>
                  <span className="inline-block bg-green-100 text-[#2d6730] text-xs font-medium px-2 py-1 rounded-full">
                    {getTipoLabel(comunicado.tipo)}
                  </span>
                </div>
              </div>
              <div className="flex items-center text-gray-500 text-sm">
                <Calendar className="h-4 w-4 mr-1" />
                {new Date(comunicado.fecha).toLocaleDateString('es-CO', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>

            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              {comunicado.titulo}
            </h2>

            <p className="text-gray-700 leading-relaxed">
              {comunicado.contenido}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Comunicados;