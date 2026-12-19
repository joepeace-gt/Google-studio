import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Experiencias from './components/Experiencias';
import Tarifas from './components/Tarifas';
import Hospedaje from './components/Hospedaje';
import Restaurante from './components/Restaurante';
import EcoFit from './components/EcoFit';
import Visita from './components/Visita';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Experiencias />
        <Tarifas />
        <Hospedaje />
        <Restaurante />
        <EcoFit />
        <Visita />
      </main>
      <Footer />
    </>
  );
}
