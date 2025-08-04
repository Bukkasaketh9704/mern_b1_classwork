// Mock authentication functions for demonstration
export const signUp = async (email: string, password: string, username: string) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const mockUser = {
    id: Date.now().toString(),
    email,
    user_metadata: { username }
  };
  
  localStorage.setItem('mockUser', JSON.stringify(mockUser));
  
  return { data: { user: mockUser }, error: null };
};

export const signIn = async (email: string, password: string) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Simple mock validation
  if (email && password.length >= 6) {
    const mockUser = {
      id: 'demo-user',
      email,
      user_metadata: { username: 'demouser' }
    };
    
    localStorage.setItem('mockUser', JSON.stringify(mockUser));
    
    return { data: { user: mockUser }, error: null };
  } else {
    return { data: null, error: { message: 'Invalid credentials' } };
  }
};

export const signOut = async () => {
  localStorage.removeItem('mockUser');
  window.location.reload();
  return { error: null };
};

export const getCurrentUser = async () => {
  const storedUser = localStorage.getItem('mockUser');
  return storedUser ? JSON.parse(storedUser) : null;
};

// Mock Supabase client (not used in this demo version)
export const supabase = {
  auth: {
    getSession: () => Promise.resolve({ data: { session: null } }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } })
  }
};
