import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Temperature_converter from "./Temperature_converter";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Temperature_converter />} />
        {/* You can add more routes here as your app grows */}
        {/* Example: <Route path="/about" element={<About />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;