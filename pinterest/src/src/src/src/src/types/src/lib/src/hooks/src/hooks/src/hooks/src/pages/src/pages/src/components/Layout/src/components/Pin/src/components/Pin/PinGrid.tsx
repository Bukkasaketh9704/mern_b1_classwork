import React from 'react';
import { PinCard } from './PinCard';
import { Pin } from '../../types';
import { motion } from 'framer-motion';

interface PinGridProps {
  pins: Pin[];
  loading?: boolean;
  onDeletePin?: (id: string) => void;
}

export const PinGrid: React.FC<PinGridProps> = ({ pins, loading, onDeletePin }) => {
  if (loading) {
    return (
      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-6 space-y-6">
        {Array.from({ length: 20 }, (_, i) => (
          <div
            key={i}
            className="break-inside-avoid mb-6 bg-gray-200 animate-pulse rounded-2xl"
            style={{ height: Math.random() * 200 + 200 }}
          />
        ))}
      </div>
    );
  }

  if (pins.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-16"
      >
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-4xl">📌</span>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No pins found</h3>
        <p className="text-gray-600">Start creating pins to see them here!</p>
      </motion.div>
    );
  }

  return (
    <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-6">
      {pins.map((pin) => (
        <PinCard key={pin.id} pin={pin} onDelete={onDeletePin} />
      ))}
    </div>
  );
};
