import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import ComputerHeader from './ComputerHeader';
import ListComputers from './ListComputers';
import ViewComputer from './ViewComputer';
import AddComputer from './AddComputer';

const Computers = () => {
    const [showSuccess, setShowSuccess] = useState(false);
    return (
        <div>
            <BrowserRouter>
                <ComputerHeader />
                <Routes>
                    <Route path='/' element={<ListComputers />} />
                    <Route path='/:computerId' element={<ViewComputer />} />
                    <Route
                        path='/add-computer'
                        element={<AddComputer setShowSuccess={setShowSuccess} />}
                    />
                </Routes>
            </BrowserRouter>
            {showSuccess && (
                <div>
                    <h2>Computer added successfully!</h2>
                    <button
                        onClick={() => {
                            setShowSuccess(false);
                        }}
                    >
                        Close
                    </button>
                </div>
            )}
        </div>
    );
};
export default Computers;
