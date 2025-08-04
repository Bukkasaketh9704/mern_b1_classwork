import React, { useState, useMemo } from 'react';
import { Header } from '../components/Layout/Header';
import { PinGrid } from '../components/Pin/PinGrid';
import { CreatePinModal } from '../components/Pin/CreatePinModal';
import { usePins } from '../hooks/usePins';
import { useAuth } from '../hooks/useAuth';
import { motion } from 'framer-motion';

export const Home: React.FC = () => {
  const { user } = useAuth();
  const { pins, loading, createPin } = usePins();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPins = useMemo(() => {
    if (!searchQuery.trim()) return pins;
    
    const query = searchQuery.toLowerCase();
    return pins.filter(pin => 
      pin.title.toLowerCase().includes(query) ||
      pin.description?.toLowerCase().includes(query) ||
      pin.user?.username?.toLowerCase().includes(query)
    );
  }, [pins, searchQuery]);

  const handleCreatePin = async (data: any) => {
    if (!user) return;
    
    await createPin({
      ...data,
      user_id: user.id,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header 
        onCreatePin={() => setIsCreateModalOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <p className="text-gray-600">
              Showing results for "<span className="font-medium">{searchQuery}</span>"
              {filteredPins.length > 0 && (
                <span className="ml-2">({filteredPins.length} pins)</span>
              )}
            </p>
          </motion.div>
        )}

        <PinGrid pins={filteredPins} loading={loading} />
      </main>

      {user && (
        <CreatePinModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onSubmit={handleCreatePin}
        />
      )}
    </div>
  );
};
