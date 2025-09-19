import React, { useState } from 'react';
import { Send, MessageSquare, AlertCircle, FileText } from 'lucide-react';

const PQR: React.FC = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    tipo: 'peticion',
    asunto: '',
    descripcion: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar el PQR
    console.log('PQR enviado:', formData);
    alert('Su PQR ha sido enviado exitosamente. Recibirá una respuesta en un plazo máximo de 5 días hábiles.');
    setFormData({
      nombre: '',
      email: '',
      tipo: 'peticion',
      asunto: '',
      descripcion: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Peticiones, Quejas y Reclamos</h1>
        <p className="text-gray-600">Envíanos tus inquietudes, sugerencias o reportes de manera fácil y segura</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="h-6 w-6 text-[#2d6730]" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Peticiones</h3>
          <p className="text-gray-600 text-sm">Solicitudes de información, documentos o servicios</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="h-6 w-6 text-orange-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Quejas</h3>
          <p className="text-gray-600 text-sm">Manifestaciones de inconformidad por servicios recibidos</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="h-6 w-6 text-red-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Reclamos</h3>
          <p className="text-gray-600 text-sm">Solicitudes de corrección o revisión de situaciones específicas</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
                Nombre completo *
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2d6730] focus:border-[#2d6730] transition-colors"
                placeholder="Ingrese su nombre completo"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Correo electrónico *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2d6730] focus:border-[#2d6730] transition-colors"
                placeholder="correo@ejemplo.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="tipo" className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de PQR *
            </label>
            <select
              id="tipo"
              name="tipo"
              value={formData.tipo}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2d6730] focus:border-[#2d6730] transition-colors"
            >
              <option value="peticion">Petición</option>
              <option value="queja">Queja</option>
              <option value="reclamo">Reclamo</option>
            </select>
          </div>

          <div>
            <label htmlFor="asunto" className="block text-sm font-medium text-gray-700 mb-2">
              Asunto *
            </label>
            <input
              type="text"
              id="asunto"
              name="asunto"
              value={formData.asunto}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2d6730] focus:border-[#2d6730] transition-colors"
              placeholder="Resumen breve del tema"
            />
          </div>

          <div>
            <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700 mb-2">
              Descripción detallada *
            </label>
            <textarea
              id="descripcion"
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2d6730] focus:border-[#2d6730] transition-colors resize-none"
              placeholder="Describa detalladamente su petición, queja o reclamo..."
            />
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>Información importante:</strong> Su PQR será procesado en un plazo máximo de 5 días hábiles. 
              Recibirá una respuesta en el correo electrónico proporcionado.
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-[#2d6730] hover:bg-[#234f26] text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
          >
            <Send className="h-5 w-5" />
            <span>Enviar PQR</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default PQR;