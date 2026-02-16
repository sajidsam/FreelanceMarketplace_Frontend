import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from '../Pages/Home';
import AddTask from '../Pages/AddTask';
import BrowseTask from '../Pages/BrowseTask';
import MyTask from '../Pages/MyTask';
import TaskDetails from '../Pages/TaskDetails';
import UpdateTask from '../Pages/UpdateTask';
import Profile from '../Pages/Profile';
import PrivateRoute from '../Components/PrivateRoute';
import HomeLayout from '../Layout/HomeLayout';
import Login from '../Pages/Login';
import Register from '../Pages/Register';
import NotFound from '../Pages/NotFound';

const AllRoutes = () => {
    return (
        <Routes>
            <Route path='/' element={<HomeLayout />}>
                <Route index element={<Home />} />
                <Route path='/browse-tasks' element={<BrowseTask />} />
                <Route
                    path='/add-task'
                    element={
                        <PrivateRoute>
                            <AddTask />
                        </PrivateRoute>
                    }
                />
                <Route
                    path='/tasks/:id'
                    element={
                        <PrivateRoute>
                            <TaskDetails />
                        </PrivateRoute>
                    }
                />
                <Route
                    path='/my-tasks'
                    element={
                        <PrivateRoute>
                            <MyTask />
                        </PrivateRoute>
                    }
                />
                <Route
                    path='/update-task/:id'
                    element={
                        <PrivateRoute>
                            <UpdateTask />
                        </PrivateRoute>
                    }
                />
                <Route
                    path='/profile'
                    element={
                        <PrivateRoute>
                            <Profile />
                        </PrivateRoute>
                    }
                />
                <Route path='/login' element={<Login />} />
                <Route path='/register' element={<Register />} />
                <Route path='/signup' element={<Register />} />
                <Route path='/sign-in' element={<Login />} />
                <Route path='/sign-up' element={<Register />} />
            </Route>
            <Route path='*' element={<NotFound />} />
        </Routes>
    );
};

export default AllRoutes;
