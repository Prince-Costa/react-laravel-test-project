import{ useState, useEffect} from 'react'
import { Link, useParams } from "react-router";
import api from '../../api/api';
import Layout from '../layout/Layout';
import moment from 'moment';

export default function ShowPost(){
    const {id} = useParams();
    const [post, setPost] = useState();

    useEffect( () => {
         const fetchPost = async () => {
            try{
                const response = await api.get(`/post/${id}`);
                setPost(response.data);
            }catch (error){
                console.error(error);
            }
        }
        fetchPost();
    }, [id]);

    return(
        <Layout>
            {post ? (
                <div className='card'>
                    <div className='d-flex justify-content-between align-items-center card-header'>
                        <h1 className='mb-0'>{post.title}<span className='text-muted fs-6'> 📝{post.author}</span></h1>
                        <Link className='btn btn-warning text-white' to={`/post/update/${post.id}`}>Edit</Link>
                    </div>
                    
                    <div className="card-body">
                        <h6>{post.category}<span className='text-muted'> ⌚{moment(post.created_at).format('MMM D YYYY H:mm A')}</span></h6>
                        <p className='mt-3'>{post.content}</p>
                    </div>
                </div>
            ) : (
                <p>Loading...</p>
            )}
        </Layout>
    )
}