import Image from "next/image";
import Header from "./Components/Header"
import Hero from "./Components/Hero";
import WhatToExpect from "./Components/WhatToExpect"
import WhoIsItFor from "./Components/WhoIsItFor"
import FestivalSnapshot from "./Components/FestivalSnapshot"
import Partners from ".//Components/Partners"
import Footer from "./Components/Footer"

export default function Home() {
  return (
    <div>
      {/* <h1> Civik</h1> */}
      <Header/>
      <Hero/>
      <WhatToExpect/>
      <WhoIsItFor/>
      <FestivalSnapshot/>
      <Partners/>
       <Footer/> 
    </div>
  );
}
