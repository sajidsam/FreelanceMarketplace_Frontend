import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from '../Pages/Home';
import AddTask from '../Pages/AddTask';
import BrowseTask from '../Pages/BrowseTask';
import MyTask from '../Pages/MyTask';
import TaskDetails from '../Pages/TaskDetails';
import Profile from '../Pages/Profile';
import PrivateRoute from '../Components/PrivateRoute';
import HomeLayout from '../Layout/HomeLayout';
import SignIn from '../Pages/SignIn';
import NotFound from '../Pages/NotFound';

const AllRoutes = () => {
    return (
        <Routes>
            <Route path='/' element={<HomeLayout />}>
                <Route index element={<Home />} />
                <Route path='/add-task' element={<AddTask />} />
                <Route path='/browse-tasks' element={<BrowseTask />} />
                <Route path='/tasks/:id' element={<TaskDetails />} />
                <Route path='/my-tasks' element={<MyTask />} />
                <Route
                    path='/profile'
                    element={
                        <PrivateRoute>
                            <Profile />
                        </PrivateRoute>
                    }
                />
            </Route>
            <Route path='/sign-up' element={<SignIn />} />
            <Route path='/sign-in' element={<SignIn />} />
            <Route path='*' element={<NotFound />} />
        </Routes>
    );
};

export default AllRoutes;
