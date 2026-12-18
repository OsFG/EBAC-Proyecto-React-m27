import './App.css';
import Main from './components/MainHTML/Main';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import React, { useEffect } from 'react';

function App() {
  
  /* OBSERVACIÓN IMPORTANTE: 
     create-react-app creó el Componente App usand una Función y en clase no hemos visto cómo
     usar los ciclos de vida con este tipo de componente
   */
  React.useEffect(() =>{
    console.log("App montada")
  })
  return (
    <div className="App">
      <Header />
      <Main />
      <Footer />
    </div>
  );
}

export default App;
