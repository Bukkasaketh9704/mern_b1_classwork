import { useState, useEffect } from 'react';
import { Board } from '../types';

// Mock data for demonstration
const mockBoards: Board[] = [
  {
    id: '1',
    title: 'Travel Inspiration',
    description: 'Beautiful places around the world',
    user_id: 'user1',
    is_private: false,
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z',
    pin_count: 12
  },
  {
    id: '2',
    title: 'Home Decor Ideas',
    description: 'Interior design and decoration inspiration',
    user_id: 'user1',
    is_private: false,
    created_at: '2024-01-14T15:30:00Z',
    updated_at: '2024-01-14T15:30:00Z',
    pin_count: 8
  },
  {
    id: '3',
    title: 'Recipe Collection',
    description: 'Delicious recipes to try',
    user_id: 'user1',
    is_private: true,
    created_at: '2024-01-13T09:15:00Z',
    updated_at: '2024-01-13T09:15:00Z',
    pin_count: 15
  }
];

export const useBoards = (userId?: string) => {
  const [boards, setBoards] = useState<Board[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBoards = async () => {
    try {
      setLoading(true);
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      let filteredBoards = mockBoards;
      if (userId) {
        filteredBoards = mockBoards.filter(board => board.user_id === userId);
      }
      
      setBoards(filteredBoards);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const createBoard = async (boardData: Omit<Board, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const newBoard: Board = {
        ...boardData,
        id: Date.now().toString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        pin_count: 0
      };
      
      setBoards(prev => [newBoard, ...prev]);
      return { data: newBoard, error: null };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : 'An error occurred' };
    }
  };

  useEffect(() => {
    fetchBoards();
  }, [userId]);

  return { boards, loading, error, createBoard, refetch: fetchBoards };
};
