
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";

import Practical1 from "./Practical 1/Practical1.jsx";
import Practical2 from "./Practical 2/Practical2.jsx";
import Practical3 from "./Practical 3/Practical3.jsx";

import "./App.css";

function NotFound() {
    return (
        <div className="not-found">
            <h1>404</h1>
            <h2>Page Not Found</h2>
            <p>The page you are looking for does not exist.</p>
            <a href="/">Return to Home</a>
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <div className="app-container">
                <Navbar />

                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Home />} />

                        <Route
                            path="/practical-1"
                            element={<Practical1 />}
                        />

                        <Route
                            path="/practical-2/*"
                            element={<Practical2 />}
                        />

                        <Route
                            path="/practical-3"
                            element={<Practical3 />}
                        />

                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;
