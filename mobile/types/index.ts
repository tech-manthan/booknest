export interface User {
  id: string;
  username: string;
  email: string;
  profileImage: string;
  createdAt: string;
}

export interface Book {
  _id: string;
  title: string;
  caption: string;
  image: string;
  rating: number;
  user: User;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  message?: string;
}

export interface GetBooksResponse {
  books: Book[];
  currentPage: number;
  totalBooks: number;
  totalPages: number;
  message?: string;
}
