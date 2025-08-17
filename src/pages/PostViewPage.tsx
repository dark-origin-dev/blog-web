import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router';
import { Container, Typography, Paper, Box, Button, Chip } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import type { Post } from '../types';

const PostViewPage = () => {
    const { postId } = useParams<{ postId: string }>();
    const [post, setPost] = useState<Post | null>(null);

    useEffect(() => {
        const savedPosts: Post[] = JSON.parse(localStorage.getItem('blogPosts') || '[]');
        const currentPost = savedPosts.find(p => p.id === postId);
        if (!currentPost) return;


        setPost(currentPost);
        const originalTitle = document.title;

        if (currentPost) {
            document.title = `${currentPost.title} | Blog Dashboard`;
        } else {
            document.title = 'Post Not Found | Blog Dashboard';
        }

        return () => {
            document.title = originalTitle;
        };
    }, [postId]);

    if (!post) {
        return (
            <Container>
                <Typography variant="h5" sx={{ mt: 4 }}>Post not found.</Typography>
                <Button component={Link} to="/" startIcon={<ArrowBack />} sx={{ mt: 2 }}>
                    Back to Dashboard
                </Button>
            </Container>
        );
    }

    return (
        <Container maxWidth="md">
            <Box sx={{ my: 4 }}>
                <Button component={Link} to="/" startIcon={<ArrowBack />} sx={{ mb: 2 }}>
                    Back to Dashboard
                </Button>
                <Paper elevation={3} sx={{ p: 4 }}>
                    <Chip
                        label={post.status}
                        color={post.status === 'Published' ? 'success' : 'warning'}
                        sx={{ mb: 2 }}
                    />
                    <Typography variant="h3" component="h1" gutterBottom>
                        {post.title}
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                        By {post.author} on {new Date(post.createdAt).toLocaleDateString()}
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 4, whiteSpace: 'pre-wrap' }}>
                        {post.content}
                    </Typography>
                </Paper>
            </Box>
        </Container>
    );
};

export default PostViewPage;