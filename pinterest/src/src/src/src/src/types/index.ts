export interface User {
  id: string;
  email: string;
  username: string;
  avatar_url?: string;
  bio?: string;
  created_at: string;
}

export interface Board {
  id: string;
  title: string;
  description?: string;
  cover_image?: string;
  user_id: string;
  is_private: boolean;
  created_at: string;
  updated_at: string;
  pin_count?: number;
}

export interface Pin {
  id: string;
  title: string;
  description?: string;
  image_url: string;
  source_url?: string;
  board_id?: string;
  user_id: string;
  created_at: string;
  updated_at: string;
  user?: User;
  board?: Board;
  likes_count?: number;
  is_liked?: boolean;
}

export interface PinFormData {
  title: string;
  description?: string;
  image_url: string;
  source_url?: string;
  board_id?: string;
}
