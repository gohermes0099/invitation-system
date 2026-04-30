'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/lib/animations';
import { Check, X, Users, Utensils } from 'lucide-react';

interface RSVPFormProps {
  eventId: string;
  className?: string;
}

interface FormData {
  name: string;
  email: string;
  attendance: 'yes' | 'no' | 'maybe';
  numberOfGuests: number;
  dietaryRestrictions: string;
  songSuggestion: string;
}

const initialFormData: FormData = {
  name: '',
  email: '',
  attendance: 'yes',
  numberOfGuests: 1,
  dietaryRestrictions: '',
  songSuggestion: ''
};

export function RSVPForm({ eventId, className }: RSVPFormProps) {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('RSVP submitted:', { eventId, ...formData });
    setIsSubmitted(true);
    setIsLoading(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={className}
    >
      <motion.h2
        variants={staggerItem}
        className="text-3xl md:text-4xl font-serif text-center mb-12 text-white"
      >
        Confirma tu Asistencia
      </motion.h2>

      <AnimatePresence mode="wait">
        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-12 border border-white/10 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center"
            >
              <Check className="w-10 h-10 text-green-400" />
            </motion.div>
            <h3 className="text-2xl font-semibold text-white mb-2">¡Gracias!</h3>
            <p className="text-white/60">Tu respuesta ha sido registrada.</p>
          </motion.div>
        ) : (
          <motion.form
            variants={staggerItem}
            onSubmit={handleSubmit}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/10 space-y-6"
          >
            {/* Name */}
            <div>
              <label className="block text-sm uppercase tracking-widest text-white/60 mb-2">
                Nombre Completo
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors"
                placeholder="María García"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm uppercase tracking-widest text-white/60 mb-2">
                Correo Electrónico
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors"
                placeholder="maria@ejemplo.com"
              />
            </div>

            {/* Attendance */}
            <div>
              <label className="block text-sm uppercase tracking-widest text-white/60 mb-2">
                ¿Asistirás?
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(['yes', 'maybe', 'no'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, attendance: option }))}
                    className={`py-3 px-4 rounded-lg border transition-all ${
                      formData.attendance === option
                        ? 'bg-white text-black border-white'
                        : 'bg-transparent text-white border-white/20 hover:border-white/40'
                    }`}
                  >
                    {option === 'yes' ? 'Sí' : option === 'maybe' ? 'Tal vez' : 'No'}
                  </button>
                ))}
              </div>
            </div>

            {/* Number of Guests */}
            {formData.attendance !== 'no' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <label className="flex items-center gap-2 text-sm uppercase tracking-widest text-white/60 mb-2">
                  <Users className="w-4 h-4" />
                  Número de Invitados
                </label>
                <input
                  type="number"
                  name="numberOfGuests"
                  min="1"
                  max="10"
                  value={formData.numberOfGuests}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors"
                />
              </motion.div>
            )}

            {/* Dietary Restrictions */}
            {formData.attendance !== 'no' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <label className="flex items-center gap-2 text-sm uppercase tracking-widest text-white/60 mb-2">
                  <Utensils className="w-4 h-4" />
                  Restricciones Alimentarias
                </label>
                <input
                  type="text"
                  name="dietaryRestrictions"
                  value={formData.dietaryRestrictions}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors"
                  placeholder="Vegetariano, алергия a frutos secos..."
                />
              </motion.div>
            )}

            {/* Song Suggestion */}
            {formData.attendance !== 'no' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <label className="block text-sm uppercase tracking-widest text-white/60 mb-2">
                  Canción para la Fiesta
                </label>
                <input
                  type="text"
                  name="songSuggestion"
                  value={formData.songSuggestion}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors"
                  placeholder="Queen - Don't Stop Me Now"
                />
              </motion.div>
            )}

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-white text-black font-semibold rounded-lg hover:bg-white/90 transition-colors disabled:opacity-50"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isLoading ? 'Enviando...' : 'Confirmar Asistencia'}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}