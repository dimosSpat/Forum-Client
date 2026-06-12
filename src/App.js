import './App.css';
import { BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom';
import Home from './pages/Home';
import CreatePost from './pages/CreatePost';
import Post from './pages/Post';
import Registration from './pages/Registration';
import Login from './pages/Login';
import {AuthContext} from './helpers/AuthContext'
import { useState, useEffect } from 'react';
import axios from "axios";
import PageNotFound from './pages/PageNotFound';
import Profile from './pages/Profile';
import ChangePassword from './pages/ChangePassword';

function App() {

          const [authState, setAuthState] = useState({
           username: "",
           id: 0,
           status: false,
      });

  useEffect(() => {
    axios.get("http://localhost:3001/auth/auth", {
        headers: {
          accessToken: localStorage.getItem("accessToken"),
        },
      })
      .then((response) => {
        if (response.data.error) {
          setAuthState({...authState, status: false});
        } else {
          setAuthState({
            username: response.data.username,
            id: response.data.id,
            status: true,
          });
        }
      });
  }, []);

  const logout = () => {
    localStorage.removeItem("accessToken");
    setAuthState({username: "",id: 0,status: false});
  };
  
 return(  
<div className="App"> 
  <AuthContext.Provider value={{authState,setAuthState}}> 
  <Router>
    <div className="navbar">
     {authState.status && (
      <>
        <Link to="/createpost">Create A Post</Link>
        <Link to="/">Home Page</Link>
      </>
    )}
    { !authState.status ? (
      <>
       <Link to="/login">Login</Link>
       <Link to="/registration">Registration</Link>
       </>
    
    ) : (

      <button onClick = {logout}> Logout</button>
    )}
     <h1>{authState.username}</h1>
    </div>


               
  <Routes>
    <Route
        path="/"
        element={authState.status ? <Home /> : <Login />}
    />
  

    <Route
      path="/createpost"
      exact
      Component={authState.status ? CreatePost : Login}
    />

    <Route path="/post/:id" exact Component={Post} />

    <Route path="/registration" exact Component={Registration} />

    <Route path="/login" exact Component={Login} />

    <Route path="/profile/:id" element={<Profile />} />
    
    <Route path="/changepassword/:id" element={<ChangePassword />} />

    <Route path="*" exact Component={PageNotFound} />



  </Routes>  
  
   </Router>  
 </AuthContext.Provider>
 </div>
 );

}

export default App;

