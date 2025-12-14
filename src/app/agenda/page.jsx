import React from "react";
import Civik from "./Civik"; 
import WhyCivik from "./WhyCivik"
import WhatToExpect from "./WhatToExpect"
export default function AgendaPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Civik />  
      <WhyCivik/>
      <WhatToExpect/>
      
    </main>
  );
}
