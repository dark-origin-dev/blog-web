import type { Post, PostsOptions, PostsResponse } from '../types';
import { initialPosts } from '../mockData';

const LOCAL_STORAGE_KEY = 'blogPosts';
const ID_COUNTER_KEY = 'blogIdCounter';

const getPostsFromStorage = (): Post[] => {
  try {
    const savedPosts = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedPosts) {
      return JSON.parse(savedPosts);
    }
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialPosts));
    return initialPosts;
  } catch (error) {
    console.error("Failed to parse posts from localStorage.", error);
    return initialPosts;
  }
};

const savePostsToStorage = (posts: Post[]): void => {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(posts));
};
const getNextId = (): string => {
  const lastIdStr = localStorage.getItem(ID_COUNTER_KEY);
  let nextId: number;

  if (lastIdStr === null) {
    const posts = getPostsFromStorage();
    if (posts.length === 0) {
      nextId = 0;
    } else {
      const maxId = Math.max(...posts.map(p => parseInt(p.id, 10)));
      nextId = maxId;
    }
  } else {
    nextId = parseInt(lastIdStr, 10);
  }

  const newId = nextId + 1;
  
  localStorage.setItem(ID_COUNTER_KEY, newId.toString());
  
  return newId.toString();
};

export const BlogService = {
  /**
   * Fetches, filters, sorts, and paginates blog posts
   * @param options The options for filtering, sorting, and pagination
   * @returns A response object with the paginated data and total count
   */
  getPosts: (options: PostsOptions = {}): PostsResponse => {
    const {
      searchTerm = '',
      orderBy = 'createdAt',
      order = 'desc',
      page = 0,
      rowsPerPage = 5,
    } = options;

    const allPosts = getPostsFromStorage();

    // Filtering
    const filteredPosts = searchTerm
      ? allPosts.filter(
          (post) =>
            post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            post.author.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : allPosts;

    const totalCount = filteredPosts.length;

    // Sorting
    const sortedPosts = filteredPosts.sort((a, b) => {
      if (a[orderBy] < b[orderBy]) return order === 'asc' ? -1 : 1;
      if (a[orderBy] > b[orderBy]) return order === 'asc' ? 1 : -1;
      return 0;
    });

    // Pagination
    const paginatedPosts = sortedPosts.slice(
      page * rowsPerPage,
      page * rowsPerPage + rowsPerPage
    );

    return {
      data: paginatedPosts,
      totalCount: totalCount,
    };
  },

  /**
   * Fetches a single post by ID
   * @param id Post ID
   * @returns Post or undefined(if not found)
   */
  getPostById: (id: string): Post | undefined => {
    const posts = getPostsFromStorage();
    return posts.find(post => post.id === id);
  },

  /**
   * Adds a new post
   * @param postData The new post data
   * @returns The newly created post
   */
  addPost: (postData: Omit<Post, 'id' | 'createdAt'>): Post => {
    const posts = getPostsFromStorage();
    const newPost: Post = {
      ...postData,
      id: getNextId(),
      createdAt: new Date().toISOString(),
    };
    const updatedPosts = [...posts, newPost];
    savePostsToStorage(updatedPosts);
    return newPost;
  },
  
  /**
   * Updates an existing post
   * @param updatedPost The post object with updated data
   * @returns The updated post
   */
  updatePost: (updatedPost: Post): Post => {
    const posts = getPostsFromStorage();
    const postIndex = posts.findIndex(p => p.id === updatedPost.id);

    if (postIndex === -1) {
      throw new Error(`Post with ID ${updatedPost.id} not found.`);
    }
    
    posts[postIndex] = updatedPost;
    savePostsToStorage(posts);
    return updatedPost;
  },
  
  /**
   * Deletes a post by ID
   * @param id Post ID of the post to be deleted
   */
  deletePost: (id: string): void => {
    const posts = getPostsFromStorage();
    const updatedPosts = posts.filter(p => p.id !== id);
    savePostsToStorage(updatedPosts);
  },
};