// src/components/PostForm.tsx
import React, { useState, useEffect } from 'react';
import {
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    TextField,
    Button,
    MenuItem,
    Grid,
} from '@mui/material';
import type { Post } from '../types';

interface PostFormProps {
    open: boolean;
    handleClose: () => void;
    handleSave: (post: Omit<Post, 'id' | 'createdAt'>) => void;
    post: Post | null;
}

const PostForm: React.FC<PostFormProps> = ({ open, handleClose, handleSave, post }) => {
    const [formData, setFormData] = useState({
        title: '',
        author: '',
        content: '',
        status: 'Draft' as 'Draft' | 'Published',
    });
    const [errors, setErrors] = useState<Partial<typeof formData>>({});

    useEffect(() => {
        if (post) {
            setFormData({
                title: post.title,
                author: post.author,
                content: post.content,
                status: post.status,
            });
        } else {
            setFormData({ title: '', author: '', content: '', status: 'Draft' });
        }
        setErrors({});
    }, [post, open]);

    const validate = (): boolean => {
        const newErrors: Partial<typeof formData> = {};
        if (!formData.title) newErrors.title = 'Title is required';
        if (!formData.author) newErrors.author = 'Author is required';
        if (!formData.content) newErrors.content = 'Content is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const onSave = () => {
        if (validate()) {
            handleSave(formData);
        }
    };

    return (
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
            <DialogTitle>{post ? 'Edit Post' : 'Add New Post'}</DialogTitle>
            <DialogContent>
                <Grid container spacing={2} sx={{ mt: 1 }}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                            name="title"
                            label="Title"
                            value={formData.title}
                            onChange={handleChange}
                            error={!!errors.title}
                            helperText={errors.title}
                            fullWidth
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                            name="author"
                            label="Author"
                            value={formData.author}
                            onChange={handleChange}
                            error={!!errors.author}
                            helperText={errors.author}
                            fullWidth
                        />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                        <TextField
                            name="content"
                            label="Content"
                            value={formData.content}
                            onChange={handleChange}
                            error={!!errors.content}
                            helperText={errors.content}
                            multiline
                            rows={10}
                            fullWidth
                        />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                        <TextField
                            name="status"
                            label="Status"
                            value={formData.status}
                            onChange={handleChange}
                            select
                            fullWidth
                        >
                            <MenuItem value="Draft">Draft</MenuItem>
                            <MenuItem value="Published">Published</MenuItem>
                        </TextField>
                    </Grid>
                </Grid>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose}>Cancel</Button>
                <Button onClick={onSave} variant="contained">Save</Button>
            </DialogActions>
        </Dialog>
    );
};

export default PostForm;