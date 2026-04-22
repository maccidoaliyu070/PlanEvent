import React, { useState } from 'react';
import { Modal } from './Modal';
import { EVENT_TYPES } from '../constants';
import { Plus, ArrowLeft, ChevronRight, Check } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface EventPlannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (project: { name: string; date: string; type: string; setup: string }) => void;
}

export const EventPlannerModal: React.FC<EventPlannerModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [step, setStep] = useState<'select' | 'details'>('select');
  const [selectedTypeId, setSelectedTypeId] = useState<string>('');
  const [selectedSetupId, setSelectedSetupId] = useState<string>('');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [clientName, setClientName] = useState<string>('');

  const selectedType = EVENT_TYPES.find(t => t.id === selectedTypeId);
  const selectedSetup = selectedType?.gallery.find(s => s.id === selectedSetupId);

  const handleSelectType = (id: string) => {
    setSelectedTypeId(id);
    setSelectedSetupId(''); // Reset setup when type changes
    setStep('details');
  };

  const handleAdd = () => {
    if (!selectedType || !clientName || !date || !selectedSetup) return;
    onAdd({
      name: `${clientName}'s ${selectedType.name}`,
      date,
      type: selectedType.name,
      setup: selectedSetup.title
    });
    handleClose();
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStep('select');
      setSelectedTypeId('');
      setSelectedSetupId('');
      setClientName('');
    }, 300);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={step === 'select' ? "Choose an Event Dimension" : `${selectedType?.name} Experience`}
      className={cn("transition-all duration-500", step === 'select' ? "max-w-2xl" : "max-w-4xl h-[90vh] md:h-[80vh]")}
    >
      <AnimatePresence mode="wait">
        {step === 'select' ? (
          <motion.div
            key="select-step"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4"
          >
            {EVENT_TYPES.map((type) => (
              <button
                key={type.id}
                onClick={() => handleSelectType(type.id)}
                className="group relative overflow-hidden rounded-2xl border border-border bg-slate-900/50 hover:border-primary/50 transition-all text-left flex flex-col"
              >
                <div className="aspect-video w-full overflow-hidden">
                  <img
                    src={type.image}
                    alt={type.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 to-transparent opacity-60" />
                </div>
                <div className="p-4 md:p-5 flex justify-between items-center bg-card">
                  <div>
                    <h3 className="font-bold text-base md:text-lg text-text-primary">{type.name}</h3>
                    <p className="text-[10px] md:text-xs text-secondary mt-1">{type.gallery.length} Design Variations</p>
                  </div>
                  <div className="bg-slate-800 p-2 md:p-2.5 rounded-xl group-hover:bg-primary group-hover:text-slate-900 transition-all shadow-lg">
                    <ChevronRight size={18} />
                  </div>
                </div>
              </button>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="details-step"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="flex flex-col h-full overflow-hidden"
          >
            {/* Header section with change button */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 shrink-0 bg-slate-900/50 p-4 rounded-2xl border border-border gap-4">
              <div className="flex items-center gap-4">
                <div className="p-2 sm:p-3 bg-primary/10 rounded-xl">
                  <Plus className="text-primary w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base sm:text-lg">{selectedType?.name} Themes</h3>
                  <p className="text-[10px] sm:text-xs text-secondary">Select a design option below</p>
                </div>
              </div>
              <button
                onClick={() => setStep('select')}
                className="flex items-center gap-2 text-[10px] sm:text-xs font-bold text-primary hover:bg-primary/10 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border border-primary/20 transition-all active:scale-95 whitespace-nowrap"
              >
                <ArrowLeft size={14} />
                Change Event Type
              </button>
            </div>

            {/* Scrollable Gallery Content */}
            <div className="flex-1 overflow-y-auto pr-1 md:pr-2 space-y-6 md:space-y-8 custom-scrollbar pb-6">
              {selectedType?.gallery.map((setup, idx) => (
                <div key={setup.id} className={cn(
                  "flex flex-col lg:flex-row gap-4 md:gap-6 p-4 md:p-6 rounded-2xl border transition-all duration-300",
                  selectedSetupId === setup.id 
                    ? "bg-primary/5 border-primary shadow-lg shadow-primary/10" 
                    : "bg-slate-900/30 border-border/50",
                  idx % 2 === 1 ? "lg:flex-row-reverse" : ""
                )}>
                  <div className="lg:w-1/2 aspect-video overflow-hidden rounded-xl shadow-xl relative group">
                    <img 
                      src={setup.image} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                      alt={setup.title} 
                    />
                    {selectedSetupId === setup.id && (
                      <div className="absolute inset-0 bg-primary/20 flex items-center justify-center backdrop-blur-[2px]">
                        <div className="bg-primary text-slate-900 p-3 rounded-full shadow-2xl scale-125">
                          <Check size={28} strokeWidth={3} />
                        </div>
                      </div>
                    )}
                    <div className="absolute top-4 left-4 bg-primary text-slate-900 text-[10px] font-black px-2 py-1 rounded uppercase tracking-widest shadow-lg z-10">
                      Option {idx + 1}
                    </div>
                  </div>
                  <div className="lg:w-1/2 flex flex-col justify-center">
                    <h4 className="text-xl md:text-2xl font-bold text-primary mb-2 md:mb-3">{setup.title}</h4>
                    <p className="text-slate-300 leading-relaxed italic mb-3 md:mb-4 text-sm md:text-base">"{setup.description}"</p>
                    <div className={cn("h-px w-12 mb-4 transition-all duration-300", selectedSetupId === setup.id ? "bg-primary w-full" : "bg-primary/30")} />
                    <p className="text-secondary text-xs md:text-sm mb-5">
                      Expertly curated atmospheric elements that make this setup unique.
                    </p>
                    <button
                      onClick={() => setSelectedSetupId(setup.id)}
                      className={cn(
                        "w-full sm:w-fit px-6 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2",
                        selectedSetupId === setup.id
                          ? "bg-primary text-slate-900"
                          : "bg-slate-800 text-text-primary hover:bg-slate-700 border border-border"
                      )}
                    >
                      {selectedSetupId === setup.id ? (
                        <>
                          <Check size={16} /> Selected
                        </>
                      ) : (
                        "Select this Vision"
                      )}
                    </button>
                  </div>
                </div>
              ))}

              {/* Final form section at bottom of scroll */}
              <div className={cn("pt-8 transition-opacity duration-300", selectedSetupId ? "opacity-100" : "opacity-50 pointer-events-none")}>
                <div className="max-w-2xl mx-auto space-y-6 bg-card p-6 md:p-8 rounded-3xl border border-border shadow-2xl">
                  <div className="text-center mb-4 md:mb-6">
                    <h3 className="text-lg md:text-xl font-bold mb-1">Confirm Selection</h3>
                    <p className="text-xs md:text-sm text-secondary italic">Finalizing plan for: {selectedSetup?.title}</p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-secondary uppercase tracking-widest mb-2 opacity-70">Client Name</label>
                      <input
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className="w-full bg-slate-950 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/40 text-text-primary text-sm"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-secondary uppercase tracking-widest mb-2 opacity-70">Proposed Date</label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-slate-950 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/40 text-text-primary text-sm"
                      />
                    </div>
                  </div>

                  <div className="bg-primary/10 border border-primary/20 p-4 rounded-xl flex justify-between items-center group overflow-hidden relative">
                    <div className="relative z-10">
                      <p className="text-[10px] font-bold text-primary uppercase tracking-widest">Base Investment</p>
                      <p className="text-xl md:text-2xl font-black text-text-primary">${selectedType?.basePrice.toLocaleString()}</p>
                    </div>
                    <div className="text-right relative z-10">
                      <p className="text-[10px] font-bold text-primary uppercase tracking-widest">Est. Ready By</p>
                      <p className="text-base md:text-lg font-bold text-secondary">72 Hours</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                    <button onClick={handleClose} className="btn-secondary flex-1 py-3 text-xs md:text-sm font-bold">
                      Discard
                    </button>
                    <button
                      onClick={handleAdd}
                      disabled={!clientName || !date || !selectedSetupId}
                      className="btn-primary flex-1 py-3 text-xs md:text-sm font-bold disabled:opacity-30 disabled:cursor-not-allowed group"
                    >
                      <span className="flex items-center justify-center gap-2">
                        <Check className="w-4 h-4" />
                        Finalize & Add
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Modal>
  );
};



function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center text-sm">
      <span className="text-secondary">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

