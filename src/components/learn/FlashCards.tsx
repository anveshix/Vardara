import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import KeyTermModal from './KeyTermModal';
import { getKeyTermDetail, KeyTermDetail } from '../../utils/termDictionary';

const Card: React.FC<{ card: any, onInspectTerm: (term: string) => void }> = ({ card, onInspectTerm }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative w-full h-[320px] cursor-pointer group perspective-1000"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div 
        className="w-full h-full preserve-3d relative transition-all duration-500"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
      >
        {/* Front */}
        <div className="absolute inset-0 backface-hidden bg-parchment rounded-2xl shadow-md border-t-8 border-moss flex flex-col items-center justify-center p-6 text-center hover:shadow-lg transition-shadow">
          <span className="text-5xl mb-4">🤔</span>
          <h3 className="font-caveat text-4xl font-bold text-pine mb-2">{card.term}</h3>
          <p className="absolute bottom-4 text-sm text-moss font-semibold opacity-60 group-hover:opacity-100">Click to flip ↺</p>
        </div>

        {/* Back */}
        <div 
          className="absolute inset-0 backface-hidden bg-white rounded-2xl shadow-md border-t-8 border-ember flex flex-col items-center justify-center p-6 text-center overflow-y-auto"
          style={{ transform: 'rotateY(180deg)' }}
        >
          <div className="w-full flex justify-between items-center mb-2">
            <span className="text-sm font-bold text-moss uppercase tracking-widest">Answer</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onInspectTerm(card.term);
              }}
              className="px-2.5 py-1 bg-moss/20 hover:bg-moss text-pine hover:text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
              title="View full 4-part Key Term details"
            >
              <Sparkles size={12} /> Deep Dive
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center w-full">
            <p className="text-depth text-lg font-semibold leading-relaxed">{card.definition}</p>
          </div>
          {card.analogy && (
            <div className="mt-3 p-3 bg-parchment rounded-xl border border-linden w-full text-left">
              <p className="text-xs font-bold text-moss mb-1 uppercase tracking-wider">In other words...</p>
              <p className="text-sm text-pine italic">{card.analogy}</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default function FlashCards({ flashcards, courseInfo }: { flashcards: any[], courseInfo?: any }) {
  const [selectedTermDetail, setSelectedTermDetail] = useState<KeyTermDetail | null>(null);

  if (!flashcards || flashcards.length === 0) return <div>No flashcards generated.</div>;

  const handleInspectTerm = (term: string) => {
    const detail = getKeyTermDetail(
      term,
      courseInfo?.title || "Soft Skills Course",
      "Flash Cards",
      courseInfo?.level || "Sprout",
      courseInfo?.hobby || "General"
    );
    setSelectedTermDetail(detail);
  };

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-4">
        {flashcards.map((card, i) => (
          <Card key={i} card={card} onInspectTerm={handleInspectTerm} />
        ))}
      </div>

      {selectedTermDetail && (
        <KeyTermModal
          termDetail={selectedTermDetail}
          onClose={() => setSelectedTermDetail(null)}
        />
      )}
    </div>
  );
}
