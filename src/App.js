import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
//import About from './components/About';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
/*import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";*/
function App() {

  {const [alert, setAlert] = useState(null); // alert is null initially
  const showAlert = (message, type) => {
    setAlert({ // alert is an object
      msg: message,
      type: type
    });
    setTimeout(() => {
      setAlert(null);
    }, 2000);
  };

  const [mode, setMode] = useState('light'); // whether dark mode is enabled or not
  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#0c0c38';
      showAlert('Dark mode has been enabled', 'success');
      document.title = 'TextUtils - Dark Mode';
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert('Light mode has been enabled', 'success');
      document.title = 'TextUtils - Light Mode';
    }
  };

  return (
    <>
    {/*<Router>*/}
      <Navbar title="TextUtils" mode={mode} toggleMode={toggleMode} AboutText="About Us" />
      <Alert alert={alert} /> 
      <div className="container my-3">
       {/** <Routes>
          <Route exact path="/about" element={<About />} />
          <Route exact path="/" element={
          } />
        </Routes>
          */}
          <TextForm showAlert={showAlert} heading="Enter the text to analyze below" mode={mode} />
      </div>
    {/*</Router>*/}
     
    </>
  );
}
}
export default App;
