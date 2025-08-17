export interface Post {
    id: string;
    title: string;
    author: string;
    content: string;
    status: 'Draft' | 'Published';
    createdAt: string;
}

export interface PostsOptions {
  searchTerm?: string;
  orderBy?: keyof Post;
  order?: 'asc' | 'desc';
  page?: number;
  rowsPerPage?: number;
}

export interface PostsResponse {
  data: Post[];
  totalCount: number;
}