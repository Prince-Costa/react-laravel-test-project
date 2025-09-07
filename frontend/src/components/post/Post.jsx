import { useState, useEffect } from 'react';
import Layout from '../layout/Layout';
import {Link} from 'react-router';
import { useLocation } from 'react-router';
import Message from '../Message';
import api from "../../api/api";
import moment from 'moment';

export default function Post (){
    const location = useLocation();

    const [posts, setPosts] = useState([]);
    const [deletePostId, setDeletePostId] = useState(0);
    const [message, setMessage] = useState('');
    const [type, setType] = useState('');

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await api.get('posts');
                setPosts(response.data);
            } catch (error) {
                console.error('Error fetching posts:', error);
            }
        };

        fetchPosts();
    }, []);

    const getDeletePostId = (id) => {
        setDeletePostId(id);
    }

    const handleDelete = async (deletePostId) => {
        // Close the modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('deletePostModal'));
        modal.hide();

        try {
            await api.delete(`posts/${deletePostId}`);
            setPosts(posts.filter(post => post.id !== deletePostId));
            setMessage('Post deleted successfully!');
            setType('success');
        } catch (error) {
            console.error('Error deleting post:', error);
        } 
    };

    return (
        <Layout>
            <Message message={location.state?.message} type={location.state?.type} />
            <Message message={message} type={type} />
            <div className='my-5 card'>
                <div className="card-header d-flex justify-content-between">
                    <h3 className='mb-0'>Posts</h3>
                    <Link className="btn btn-primary mb-0" to="/post/create">Create Post</Link>
                </div>

                <table className="table table-striped mb-0">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Title</th>
                            <th>Author</th>
                            <th>Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {posts.map((post, index) => (
                            <tr key={post.id}>
                                <td>{index + 1}</td>
                                <td>{post.title}</td>
                                <td>{post.author}</td>
                                <td>{moment(post.created_at).format('MMM D YYYY, h:mm A')}</td>
                                <td className='d-flex'>
                                    <Link className="btn btn-sm btn-info text-white me-2" to={`/post/show/${post.id}`}>Show</Link>
                                    <Link className="btn btn-sm btn-warning text-white me-2" to={`/post/update/${post.id}`}>Edit</Link>
                                    <button type="button" className="btn btn-sm btn-danger" onClick={() => getDeletePostId(post.id)} data-bs-toggle="modal" data-bs-target="#deletePostModal">
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>  
            </div>

            <div className="modal fade" id="deletePostModal" tabIndex="-1" aria-labelledby="deletePostModal" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header bg-danger text-white">
                            <h1 className="modal-title fs-5" id="deletePostModalLabel">Delete Post</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            Are You Sure You Want to Delete This Post?
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" className="btn btn-primary" onClick={() => handleDelete(deletePostId)}>Delete</button>
                        </div>
                    </div>
                </div>
            </div>

        </Layout>
    );
};