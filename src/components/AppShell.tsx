import { BrowserRouter, Route, Routes } from 'react-router';
import AdminKeyGate from '../features/auth/AdminKeyGate';
import ListComputers from '../features/computers/ListComputers';
import ViewComputer from '../features/computers/ViewComputer';
import ViewSitrep from '../features/sitreps/ViewSitrep';
import AppHeader from './AppHeader';

const AppShell = () => (
    <AdminKeyGate>
        <div className='bbs-frame'>
            <BrowserRouter>
                <AppHeader />
                <main className='app-main'>
                    <Routes>
                        <Route path='/' element={<ListComputers />} />
                        <Route
                            path='/sitreps/:sitrepId'
                            element={<ViewSitrep />}
                        />
                        <Route path='/:computerId' element={<ViewComputer />} />
                    </Routes>
                </main>
            </BrowserRouter>
        </div>
    </AdminKeyGate>
);

export default AppShell;
