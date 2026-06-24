import { Outlet } from 'react-router-dom';
import TeacherNavbar from '../components/TeacherNavbar';
import TeacherSidebar from '../components/TeacherSidebar';

const TeacherLayout = () => {
    return (
        <div className='flex min-h-screen bg-slate-100'>
        {/* sidebar */}
        <TeacherSidebar></TeacherSidebar>
        {/* Main Content */}
        <div className='flex-1'>
            <TeacherNavbar></TeacherNavbar>

            <main className='p-6'>
                <Outlet></Outlet>
            </main>
        </div>
        </div>
    );
};

export default TeacherLayout;

