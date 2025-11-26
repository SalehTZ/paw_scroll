export interface User {
  id: string;
  username: string;
  avatar: string;
  bio?: string;
  stats?: {
    posts: number;
    followers: string;
    following: number;
  };
}

export interface Comment {
  id: string;
  user: User;
  text: string;
  timestamp: string;
}

export interface Post {
  id: string;
  user: User;
  image: string;
  caption: string;
  likes: number;
  commentsCount: number;
  timestamp: string;
  tags?: string[];
  comments?: Comment[];
}
