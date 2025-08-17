import { Add, Delete, Edit } from '@mui/icons-material';
import {
  Box,
  Button,
  Container,
  IconButton,
  Paper,
  Table, TableBody,
  TableCell, TableContainer, TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  TextField,
  Typography,
} from '@mui/material';
import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

import DeleteConfirmation from '../components/DeleteConfirmation';
import PostForm from '../components/PostForm';
import { BlogService } from '../services/BlogService';
import type { Post } from '../types';

type Order = 'asc' | 'desc';

const DashboardPage = () => {
  const navigate = useNavigate();

  const [posts, setPosts] = useState<Post[]>([]);
  const [totalPosts, setTotalPosts] = useState(0);

  const [searchTerm, setSearchTerm] = useState('');
  const [orderBy, setOrderBy] = useState<keyof Post>('createdAt');
  const [order, setOrder] = useState<Order>('desc');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const [openForm, setOpenForm] = useState(false);
  const [currentPost, setCurrentPost] = useState<Post | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [postToDelete, setPostToDelete] = useState<Post | null>(null);

  const loadPosts = useCallback(() => {
    const { data, totalCount } = BlogService.getPosts({
      searchTerm,
      orderBy,
      order,
      page,
      rowsPerPage,
    });
    setPosts(data);
    setTotalPosts(totalCount);
  }, [searchTerm, orderBy, order, page, rowsPerPage]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const handleSave = (postData: Omit<Post, 'id' | 'createdAt'>) => {
    if (currentPost) {
      BlogService.updatePost({ ...currentPost, ...postData });
    } else {
      BlogService.addPost(postData);
    }
    setOpenForm(false);
    loadPosts();
  };

  const confirmDelete = () => {
    if (postToDelete) {
      BlogService.deletePost(postToDelete.id);
      setDeleteOpen(false);
      setPostToDelete(null);
      loadPosts();
    }
  };

  const handleAdd = () => {
    setCurrentPost(null);
    setOpenForm(true);
  };
  const handleEdit = (post: Post) => {
    setCurrentPost(post);
    setOpenForm(true);
  };
  const handleDelete = (post: Post) => {
    setPostToDelete(post);
    setDeleteOpen(true);
  };

  const handleSortRequest = (property: keyof Post) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
    setPage(0);
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Container>
      <Box sx={{ my: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Blog Management
        </Typography>
        <Button variant="contained" startIcon={<Add />} onClick={handleAdd}>
          Add Post
        </Button>
      </Box>
      <TextField
        label="Search by Title or Author"
        variant="outlined"
        fullWidth
        margin="normal"
        onChange={handleSearchChange}
      />
      <TableContainer component={Paper}>
        <Table>

          <TableHead>
            <TableRow>
              <TableCell sortDirection={orderBy === 'title' ? order : false}>
                <TableSortLabel active={orderBy === 'title'} direction={orderBy === 'title' ? order : 'asc'} onClick={() => handleSortRequest('title')}>Title</TableSortLabel>
              </TableCell>
              <TableCell>Author</TableCell>
              <TableCell sortDirection={orderBy === 'createdAt' ? order : false}>
                <TableSortLabel active={orderBy === 'createdAt'} direction={orderBy === 'createdAt' ? order : 'asc'} onClick={() => handleSortRequest('createdAt')}>Date</TableSortLabel>
              </TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {posts.map((post) => (
              <TableRow
                key={post.id}
                hover
                onClick={() => navigate(`/post/${post.id}`)}
                sx={{ cursor: 'pointer' }}
              >
                <TableCell>{post.title}</TableCell>
                <TableCell>{post.author}</TableCell>
                <TableCell>{new Date(post.createdAt).toLocaleDateString()}</TableCell>
                <TableCell>{post.status}</TableCell>
                <TableCell>
                  <IconButton
                    onClick={(e) => {
                    e.stopPropagation();
                    handleEdit(post);
                    }}
                    color="primary"
                  >
                    <Edit />
                  </IconButton>
                  <IconButton
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDelete(post)
                    }}
                    color="error"
                  >
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={totalPosts}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </TableContainer>

      <PostForm open={openForm} handleClose={() => setOpenForm(false)} handleSave={handleSave} post={currentPost} />
      <DeleteConfirmation open={deleteOpen} handleClose={() => setDeleteOpen(false)} handleConfirm={confirmDelete} />

    </Container>
  );
};

export default DashboardPage;