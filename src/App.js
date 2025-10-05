import Login from './components/auth/Login';
import { useDispatch, useSelector } from "react-redux";
import { initializeSession } from "./store/thunks/auth";
import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import AuthenticatedRoute from './routes/AuthenticatedRoute';
import PublicRoute from './routes/PublicRoute';
import 'antd/dist/reset.css';
import TaskManagement from './components/dashboard/TaskManagement';
import Signup from './components/auth/Signup';



function App() {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);

  useEffect(() => {

    dispatch(initializeSession());
  }, [dispatch]);

if (auth.loading) return <div>App Loading...</div>;

  return (
    <div className="App">
      <Routes>
        <Route element={<PublicRoute />}>
          <Route path="/" element={<Login />} />
          <Route path='/signup' element={<Signup/>}/>
        </Route>
        <Route element={<AuthenticatedRoute />}>
          <Route path="/tasks" element={<TaskManagement/>} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
