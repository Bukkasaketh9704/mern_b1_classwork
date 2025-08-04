import React, { useState } from 'react';
import { Heart, ExternalLink, MoreHorizontal, Download } from 'lucide-react';
import { Pin } from '../../types';
import { motion } from 'framer-motion';

interface PinCardProps {
  pin: Pin;
  onDelete?: (id: string) => void;
}

export const PinCard: React.FC<PinCardProps> = ({ pin, onDelete }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -8 }}
      className="break-inside-avoid mb-6 group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
        {/* Image Container */}
        <div className="relative overflow-hidden">
          {!imageLoaded && (
            <div className="w-full h-64 bg-gray-200 animate-pulse rounded-t-2xl"></div>
          )}
          <img
            src={pin.image_url}
            alt={pin.title}
            className={`w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105 ${
              imageLoaded ? 'block' : 'hidden'
            }`}
            onLoad={handleImageLoad}
            loading="lazy"
          />

          {/* Overlay Actions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 bg-black bg-opacity-20 flex items-start justify-between p-4"
          >
            <div className="flex space-x-2">
              {pin.source_url && (
                <a
                  href={pin.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink className="w-4 h-4 text-gray-700" />
                </a>
              )}
              <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors">
                <Download className="w-4 h-4 text-gray-700" />
              </button>
            </div>

            <div className="flex space-x-2">
              <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors">
                <Heart className="w-4 h-4 text-gray-700" />
              </button>
              <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors">
                <MoreHorizontal className="w-4 h-4 text-gray-700" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
            {pin.title}
          </h3>
          {pin.description && (
            <p className="text-gray-600 text-sm mb-3 line-clamp-3">
              {pin.description}
            </p>
          )}

          {/* User Info */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-xs font-medium text-gray-600">
                  {pin.user?.username?.[0]?.toUpperCase() || 'U'}
                </span>
              </div>
              <span className="text-sm font-medium text-gray-700">
                {pin.user?.username || 'Unknown'}
              </span>
            </div>

            {pin.board && (
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                {pin.board.title}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
