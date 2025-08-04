import React, { useState } from 'react';
import { Plus, Grid, Lock, Globe } from 'lucide-react';
import { Header } from '../components/Layout/Header';
import { useBoards } from '../hooks/useBoards';
import { useAuth } from '../hooks/useAuth';
import { motion } from 'framer-motion';

export const Boards: React.FC = () => {
  const { user } = useAuth();
  const { boards, loading, createBoard } = useBoards(user?.id);
  const [isCreating, setIsCreating] = useState(false);
  const [newBoardTitle, setNewBoardTitle] = useState('');
  const [newBoardDescription, setNewBoardDescription] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);

  const handleCreateBoard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newBoardTitle.trim()) return;

    setIsCreating(true);
    try {
      await createBoard({
        title: newBoardTitle.trim(),
        description: newBoardDescription.trim() || undefined,
        user_id: user.id,
        is_private: isPrivate,
      });
      setNewBoardTitle('');
      setNewBoardDescription('');
      setIsPrivate(false);
    } catch (error) {
      console.error('Error creating board:', error);
    } finally {
      setIsCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }, (_, i) => (
              <div
                key={i}
                className="aspect-square bg-gray-200 animate-pulse rounded-2xl"
              />
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Boards</h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* Create New Board */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-square bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center p-6 hover:border-gray-400 transition-colors cursor-pointer group"
          >
            <form onSubmit={handleCreateBoard} className="w-full text-center">
              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-gray-300 transition-colors">
                <Plus className="w-6 h-6 text-gray-600" />
              </div>
              
              <input
                type="text"
                placeholder="Board title"
                value={newBoardTitle}
                onChange={(e) => setNewBoardTitle(e.target.value)}
                className="w-full text-center bg-transparent border-none outline-none font-medium text-gray-900 placeholder-gray-500 mb-2"
                maxLength={50}
              />
              
              <textarea
                placeholder="Description (optional)"
                value={newBoardDescription}
                onChange={(e) => setNewBoardDescription(e.target.value)}
                className="w-full text-center bg-transparent border-none outline-none text-sm text-gray-600 placeholder-gray-400 resize-none mb-4"
                rows={2}
                maxLength={200}
              />

              <div className="flex items-center justify-center space-x-2 mb-4">
                <button
                  type="button"
                  onClick={() => setIsPrivate(!isPrivate)}
                  className={`p-2 rounded-full transition-colors ${
                    isPrivate ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {isPrivate ? <Lock className="w-4 h-4" /> : <Globe className="w-4 h-4" />}
                </button>
                <span className="text-xs text-gray-500">
                  {isPrivate ? 'Private' : 'Public'}
                </span>
              </div>

              <button
                type="submit"
                disabled={!newBoardTitle.trim() || isCreating}
                className="px-4 py-2 bg-red-500 text-white rounded-full text-sm font-medium hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isCreating ? 'Creating...' : 'Create'}
              </button>
            </form>
          </motion.div>

          {/* Existing Boards */}
          {boards.map((board, index) => (
            <motion.div
              key={board.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="aspect-square bg-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
            >
              <div className="w-full h-full p-6 flex flex-col justify-between">
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <Grid className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                      {board.title}
                    </h3>
                    {board.description && (
                      <p className="text-sm text-gray-600 line-clamp-3">
                        {board.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    {board.pin_count || 0} pins
                  </span>
                  <div className="flex items-center space-x-1">
                    {board.is_private ? (
                      <Lock className="w-3 h-3 text-gray-400" />
                    ) : (
                      <Globe className="w-3 h-3 text-gray-400" />
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {boards.length === 0 && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Grid className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No boards yet</h3>
            <p className="text-gray-600 mb-6">Create your first board to organize your pins!</p>
          </motion.div>
        )}
      </main>
    </div>
  );
};
