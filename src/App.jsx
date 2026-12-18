import { React, useState } from "react";
import Header from "./components/Header";
import HeroSection from "./components/Hero";
import PopularSection from "./components/PopularSection";

function App () {
  return (
    <>
      <Header/>
      <main>
        <HeroSection/>
        <PopularSection/>
      </main>
    </>
  )
}

export default App;