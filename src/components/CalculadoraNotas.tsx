import React, { useState } from 'react';
import { Calculator, Plus, Trash2, BookOpen } from 'lucide-react';
import { Nota } from '../types';

const CalculadoraNotas: React.FC = () => {
  const [materias, setMaterias] = useState<Nota[]>([
    {
      materia: '',
      nota1: 0,
      nota2: 0,
      nota3: 0,
      porcentaje1: 30,
      porcentaje2: 30,
      porcentaje3: 40
    }
  ]);

  const agregarMateria = () => {
    setMaterias([
      ...materias,
      {
        materia: '',
        nota1: 0,
        nota2: 0,
        nota3: 0,
        porcentaje1: 30,
        porcentaje2: 30,
        porcentaje3: 40
      }
    ]);
  };

  const eliminarMateria = (index: number) => {
    if (materias.length > 1) {
      setMaterias(materias.filter((_, i) => i !== index));
    }
  };

  const actualizarMateria = (index: number, campo: keyof Nota, valor: string | number) => {
    const nuevasMaterias = [...materias];
    if (campo === 'materia') {
      nuevasMaterias[index][campo] = valor as string;
    } else {
      nuevasMaterias[index][campo] = Number(valor);
    }
    setMaterias(nuevasMaterias);
  };

  const calcularNotaFinal = (materia: Nota) => {
    if (materia.porcentaje1 + materia.porcentaje2 + materia.porcentaje3 !== 100) {
      return 0;
    }
    
    const notaFinal = (
      (materia.nota1 * materia.porcentaje1 / 100) +
      (materia.nota2 * materia.porcentaje2 / 100) +
      (materia.nota3 * materia.porcentaje3 / 100)
    );
    
    return Math.round(notaFinal * 100) / 100;
  };

  const calcularPromedio = () => {
    const materiasConNotas = materias.filter(m => m.materia && calcularNotaFinal(m) > 0);
    if (materiasConNotas.length === 0) return 0;
    
    const suma = materiasConNotas.reduce((acc, materia) => acc + calcularNotaFinal(materia), 0);
    return Math.round((suma / materiasConNotas.length) * 100) / 100;
  };

  const getEstado = (nota: number) => {
    if (nota >= 4.6) return { texto: 'Excelente', color: 'text-green-600 bg-green-100' };
    if (nota >= 4.0) return { texto: 'Sobresaliente', color: 'text-blue-600 bg-blue-100' };
    if (nota >= 3.5) return { texto: 'Aceptable', color: 'text-yellow-600 bg-yellow-100' };
    if (nota >= 3.0) return { texto: 'Básico', color: 'text-orange-600 bg-orange-100' };
    return { texto: 'Insuficiente', color: 'text-red-600 bg-red-100' };
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Calculadora de Notas</h1>
        <p className="text-gray-600">Calcula tu promedio académico ingresando las notas de cada materia</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Calculator className="h-6 w-6 text-[#2d6730]" />
            <h2 className="text-xl font-semibold text-gray-900">Materias y Calificaciones</h2>
          </div>
          <button
            onClick={agregarMateria}
            className="bg-[#2d6730] hover:bg-[#234f26] text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Agregar Materia</span>
          </button>
        </div>

        <div className="space-y-6">
          {materias.map((materia, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div className="lg:col-span-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Materia
                  </label>
                  <input
                    type="text"
                    value={materia.materia}
                    onChange={(e) => actualizarMateria(index, 'materia', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#2d6730] focus:border-[#2d6730]"
                    placeholder="Nombre de la materia"
                  />
                </div>

                <div className="lg:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nota 1 (%)
                  </label>
                  <div className="flex space-x-1">
                    <input
                      type="number"
                      min="0"
                      max="5"
                      step="0.1"
                      value={materia.nota1 || ''}
                      onChange={(e) => actualizarMateria(index, 'nota1', e.target.value)}
                      className="flex-1 px-2 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#2d6730] focus:border-[#2d6730]"
                    />
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={materia.porcentaje1 || ''}
                      onChange={(e) => actualizarMateria(index, 'porcentaje1', e.target.value)}
                      className="w-16 px-2 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#2d6730] focus:border-[#2d6730]"
                    />
                  </div>
                </div>

                <div className="lg:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nota 2 (%)
                  </label>
                  <div className="flex space-x-1">
                    <input
                      type="number"
                      min="0"
                      max="5"
                      step="0.1"
                      value={materia.nota2 || ''}
                      onChange={(e) => actualizarMateria(index, 'nota2', e.target.value)}
                      className="flex-1 px-2 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#2d6730] focus:border-[#2d6730]"
                    />
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={materia.porcentaje2 || ''}
                      onChange={(e) => actualizarMateria(index, 'porcentaje2', e.target.value)}
                      className="w-16 px-2 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#2d6730] focus:border-[#2d6730]"
                    />
                  </div>
                </div>

                <div className="lg:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nota 3 (%)
                  </label>
                  <div className="flex space-x-1">
                    <input
                      type="number"
                      min="0"
                      max="5"
                      step="0.1"
                      value={materia.nota3 || ''}
                      onChange={(e) => actualizarMateria(index, 'nota3', e.target.value)}
                      className="flex-1 px-2 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#2d6730] focus:border-[#2d6730]"
                    />
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={materia.porcentaje3 || ''}
                      onChange={(e) => actualizarMateria(index, 'porcentaje3', e.target.value)}
                      className="w-16 px-2 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#2d6730] focus:border-[#2d6730]"
                    />
                  </div>
                </div>

                <div className="lg:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nota Final
                  </label>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#2d6730]">
                      {calcularNotaFinal(materia).toFixed(2)}
                    </div>
                    {materia.materia && calcularNotaFinal(materia) > 0 && (
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getEstado(calcularNotaFinal(materia)).color}`}>
                        {getEstado(calcularNotaFinal(materia)).texto}
                      </span>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-1 flex justify-center">
                  {materias.length > 1 && (
                    <button
                      onClick={() => eliminarMateria(index)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  )}
                </div>
              </div>

              {materia.porcentaje1 + materia.porcentaje2 + materia.porcentaje3 !== 100 && (
                <div className="mt-2 text-sm text-red-600">
                  ⚠️ Los porcentajes deben sumar 100%
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-2 mb-4">
          <BookOpen className="h-6 w-6 text-[#2d6730]" />
          <h2 className="text-xl font-semibold text-gray-900">Resumen General</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">Materias Evaluadas</div>
            <div className="text-2xl font-bold text-gray-900">
              {materias.filter(m => m.materia && calcularNotaFinal(m) > 0).length}
            </div>
          </div>

          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">Promedio General</div>
            <div className="text-3xl font-bold text-[#2d6730]">
              {calcularPromedio().toFixed(2)}
            </div>
          </div>

          <div className="text-center p-4 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">Estado Académico</div>
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getEstado(calcularPromedio()).color}`}>
              {getEstado(calcularPromedio()).texto}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalculadoraNotas;