import { useState, useEffect } from 'react';

interface MockUser {
  id: string;
  email: string;
  user_metadata?: {
    username?: string;
  };
}

export const useAuth = () => {
  const [user, setUser] = useState<MockUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate auth check
    const checkAuth = async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Check if user is "logged in" (stored in localStorage for demo)
      const storedUser = localStorage.getItem('mockUser');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      
      setLoading(false);
    };

    checkAuth();
  }, []);

  return { user, loading };
};
