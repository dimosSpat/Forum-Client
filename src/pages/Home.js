import React, {useContext} from "react";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../helpers/AuthContext";
import { Link } from "react-router-dom";

function Home() {
  const [listOfPosts, setListOfPosts] = useState([]);
  const [likedPosts, setLikedPosts] = useState([]);
  const {authState} = useContext(AuthContext)
  let navigate = useNavigate();

  useEffect(() => {
    if (!authState.status) {
      navigate('/login');
    }else {
      
    
        axios.get("http://localhost:3001/posts", {headers: {accessToken: localStorage.getItem("accessToken"), }}).then((response) => {
          setListOfPosts(response.data.listOfPosts);
          setLikedPosts(
            (response.data.likedPosts || []).map((like) => {
              return like.PostId;
            })
         );
      });
    }      
  }, []);

  const likeAPost = (postId) => {
  axios
    .post(
      "http://localhost:3001/likes",
      { PostId: postId },
      {headers: {accessToken: localStorage.getItem("accessToken"), }}
    )
    .then((response) => {
      setListOfPosts(
        listOfPosts.map((post) => {
          if (post.id === postId) {
            if (response.data.liked) {
              return {
                ...post,
                Likes: [...(post.Likes || []), 0],
              };
            } else {
              return {
                ...post,
                Likes: post.Likes
                  ? post.Likes.slice(0, -1)
                  : [],
              };
            }
          } else {
            return post;
          }
        })
      );
    });
};

  return (
    <div>
      {listOfPosts.map((value, key) => {
        return (
          <div
            className="post"
            onClick={() => {
              navigate(`/post/${value.id}`);
            }}
          >
            <div className="title"> {value.title} </div>
            <div className="body">{value.postText}</div>
            <div className="footer">
              <Link
                to={`/profile/${value.UserId}`}
                onClick={(e) => e.stopPropagation()}
              >
                {value.username}
              </Link> 
              
            <button
          onClick={(e) => {
            e.stopPropagation();
             likeAPost(value.id);
           }}
          >
              Like
            </button>
            <label>{value.Likes?.length || 0}</label>
            </div>
          </div>

          
        );
      })}
    </div>
  );
}

export default Home;