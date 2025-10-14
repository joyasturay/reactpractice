import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import React, { Suspense, useContext, useState } from "react";
import { countContext } from "./context";
import { countAtom } from "./store/atoms/count";
import { RecoilRoot, useRecoilState, useRecoilValue } from "recoil";
//import  Landing  from "./pages/landing";
const LandPage=React.lazy(()=>import("./pages/landing"))

function Home() {
  const navigate = useNavigate();
  return (
    <div>
      <button
        onClick={() => {
          navigate("/landing");
        }}
      >
        Landing Button
      </button>
    </div>
  );
}

function App() {
  return (
   <div>
    <RecoilRoot>
    <Count/>
    </RecoilRoot>
   </div>

  );
}
function Buttons(){
  const [count,setCount]=useRecoilState(countAtom);
  return(
    <div>
      <button onClick={()=>{
        setCount(count+1)
      }}>inc</button>
      <button onClick={()=>{
        setCount(count+1)
      }}>dec</button>
    </div>
  )

}
function CountRenderer(){
  const count=useRecoilValue(countAtom);
  return(
    <div>
      {count}
    </div>
  )
}
function Count(){
  return(
    <div>
     <CountRenderer/>
       <Buttons />
    </div>
  )

}

export default App;
