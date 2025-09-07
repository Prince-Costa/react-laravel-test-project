import {useState, useEffect } from 'react';
import api from "../../api/api";
import Layout from '../layout/Layout';
import { useNavigate , useParams} from 'react-router';
import Message from '../Message';

export default function UpdatePost(){

    const {id} = useParams();

    const [formData, setFormData] = useState({
        'title' : '',
        'content' : '',
        'category' : '',
        'author' : ''
    });

    useEffect(()=>{
        const fetchPost = async () => {
            try {
                const response = await api.get(`post/${id}`);
                setFormData(response.data);
            } catch (error) {
                console.error('Error fetching post:', error);
            }
        };

        fetchPost();
    }, [id]);

    const [isSubmitted, setIsSubmitted] = useState(false);
    const navigate = useNavigate();
    const [message, setMessage] = useState('');
    const [error, setError] = useState({
        'title' : '',
        'content' : '',
        'category' : '',
        'author' : ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitted(true);

        try {
            const response = await api.put(`posts/update/${id}`, formData);
            // If success, you might want to reset errors
            setError({
                title: '',
                content: '',
                category: '',
                author: ''
            });
            
            // Redirect to posts list with success message
            navigate('/post', { state: { message: 'Post updated successfully!', type: 'success' } });
        } catch (err) {
            if (err.response?.status === 422) {
                setError({
                    title: err.response.data.errors.title ? err.response.data.errors.title[0] : '',
                    content: err.response.data.errors.content ? err.response.data.errors.content[0] : '',
                    category: err.response.data.errors.category ? err.response.data.errors.category[0] : '',
                    author: err.response.data.errors.author ? err.response.data.errors.author[0] : ''
                });
                setIsSubmitted(false);
            } else {
                setError({
                    title: '',
                    content: '',
                    category: '',
                    author: '',
                });

                setMessage('Something went wrong');
                setIsSubmitted(false);
            }
        }
    };



    const handleInputChange = (e) => {
        setFormData({
            ...formData, 
            [e.target.name] : e.target.value
        })
    }

    return(
        <Layout>
            <h1>Update Post</h1>
            {message && <Message message={message} type='danger' />}
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="title" className="form-label">Title</label>
                    <input type="text" className="form-control" id="title" name="title" value={formData.title} onChange={handleInputChange} />
                    {error.title && <p style={{color: 'red'}}>{error.title}</p>}                
                </div>
                <div className="row">
                    <div className="col-md-6">
                        <div className="mb-3">
                            <label htmlFor="author" className="form-label">Author</label>
                            <input type="text" className="form-control" id="author" name="author" value={formData.author} onChange={handleInputChange} />
                            {error.author && <p style={{color: 'red'}}>{error.author}</p>}
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="mb-3">
                            <label htmlFor="category" className="form-label">Category</label>
                            <select className='form-control' name="category" id="category" value={formData.category} onChange={handleInputChange}>
                                <option value="">Select Category</option>
                                <option value="Web Technology">Web Technology</option>
                                <option value="Technology">Technology</option>
                                <option value="Artificial Inteligence">Artificial Inteligence</option>
                            </select>
                            {error.category && <p style={{color: 'red'}}>{error.category}</p>}
                        </div>
                    </div>
                </div>
                <div className="mb-3">
                    <label htmlFor="content" className="form-label">Content</label>
                    <textarea className="form-control" id="content" name="content" style={{height: '200px'}} value={formData.content} onChange={handleInputChange}></textarea>
                    {error.content && <p style={{color: 'red'}}>{error.content}</p>}
                </div>
                {isSubmitted 
                ? <button className="btn btn-success" disabled>Submitted</button> 
                : <button type="submit" className="btn btn-primary">Submit</button>
                }
            </form>
        </Layout>
    );
}