import { useState, useEffect } from 'react';
import { Pin } from '../types';

// Mock data for demonstration
const mockPins: Pin[] = [
  {
    id: '1',
    title: 'Beautiful Mountain Landscape',
    description: 'A stunning view of snow-capped mountains during sunset',
    image_url: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=400',
    source_url: 'https://pexels.com',
    user_id: 'user1',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z',
    user: { id: 'user1', username: 'naturelover', email: 'user@example.com', created_at: '2024-01-01T00:00:00Z' }
  },
  {
    id: '2',
    title: 'Modern Architecture Design',
    description: 'Contemporary building with clean lines and glass facade',
    image_url: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=400',
    user_id: 'user2',
    created_at: '2024-01-14T15:30:00Z',
    updated_at: '2024-01-14T15:30:00Z',
    user: { id: 'user2', username: 'architect', email: 'arch@example.com', created_at: '2024-01-01T00:00:00Z' }
  },
  {
    id: '3',
    title: 'Delicious Coffee Art',
    description: 'Perfect latte art in a cozy coffee shop',
    image_url: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=400',
    user_id: 'user3',
    created_at: '2024-01-13T09:15:00Z',
    updated_at: '2024-01-13T09:15:00Z',
    user: { id: 'user3', username: 'coffeelover', email: 'coffee@example.com', created_at: '2024-01-01T00:00:00Z' }
  },
  {
    id: '4',
    title: 'Tropical Beach Paradise',
    description: 'Crystal clear waters and white sandy beaches',
    image_url: 'https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg?auto=compress&cs=tinysrgb&w=400',
    user_id: 'user4',
    created_at: '2024-01-12T14:20:00Z',
    updated_at: '2024-01-12T14:20:00Z',
    user: { id: 'user4', username: 'traveler', email: 'travel@example.com', created_at: '2024-01-01T00:00:00Z' }
  },
  {
    id: '5',
    title: 'Vintage Camera Collection',
    description: 'Classic film cameras from the golden age of photography',
    image_url: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=400',
    user_id: 'user5',
    created_at: '2024-01-11T11:45:00Z',
    updated_at: '2024-01-11T11:45:00Z',
    user: { id: 'user5', username: 'photographer', email: 'photo@example.com', created_at: '2024-01-01T00:00:00Z' }
  },
  {
    id: '6',
    title: 'Fresh Garden Vegetables',
    description: 'Organic vegetables straight from the garden',
    image_url: 'https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg?auto=compress&cs=tinysrgb&w=400',
    user_id: 'user6',
    created_at: '2024-01-10T16:30:00Z',
    updated_at: '2024-01-10T16:30:00Z',
    user: { id: 'user6', username: 'gardener', email: 'garden@example.com', created_at: '2024-01-01T00:00:00Z' }
  },
  {
    id: '7',
    title: 'Cozy Reading Nook',
    description: 'Perfect corner for reading with natural light',
    image_url: 'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg?auto=compress&cs=tinysrgb&w=400',
    user_id: 'user7',
    created_at: '2024-01-09T13:15:00Z',
    updated_at: '2024-01-09T13:15:00Z',
    user: { id: 'user7', username: 'bookworm', email: 'books@example.com', created_at: '2024-01-01T00:00:00Z' }
  },
  {
    id: '8',
    title: 'Minimalist Workspace',
    description: 'Clean and organized desk setup for productivity',
    image_url: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=400',
    user_id: 'user8',
    created_at: '2024-01-08T10:00:00Z',
    updated_at: '2024-01-08T10:00:00Z',
    user: { id: 'user8', username: 'designer', email: 'design@example.com', created_at: '2024-01-01T00:00:00Z' }
  }
];

export const usePins = () => {
  const [pins, setPins] = useState<Pin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPins = async () => {
    try {
      setLoading(true);
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setPins(mockPins);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const createPin = async (pinData: Omit<Pin, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const newPin: Pin = {
        ...pinData,
        id: Date.now().toString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        user: { id: pinData.user_id, username: 'currentuser', email: 'current@example.com', created_at: '2024-01-01T00:00:00Z' }
      };
      
      setPins(prev => [newPin, ...prev]);
      return { data: newPin, error: null };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : 'An error occurred' };
    }
  };

  const deletePin = async (id: string) => {
    try {
      setPins(prev => prev.filter(pin => pin.id !== id));
      return { error: null };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'An error occurred' };
    }
  };

  useEffect(() => {
    fetchPins();
  }, []);

  return { pins, loading, error, createPin, deletePin, refetch: fetchPins };
};
