import { React, useState } from "react";
import Header from "./components/Header";
import HeroSection from "./components/Hero";

function App () {
  return (
    <>
      <Header/>
      <main>
        <HeroSection/>
      </main>
    </>
  )
}

export default App;