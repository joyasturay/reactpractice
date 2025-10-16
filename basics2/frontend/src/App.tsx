import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import React, { Suspense, useContext, useState } from "react";
import { countContext } from "./context";
import { countAtom, evenSelector } from "./store/atoms/count";
import { RecoilRoot, useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { notificationAtom } from "./store/atoms/linkedin";
//import  Landing  from "./pages/landing";
const LandPage=React.lazy(()=>import("./pages/landing"))

/*function Home() {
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
}*/
function Notification(){
  const notification=useRecoilValue(notificationAtom)
  const setNotification=useSetRecoilState(notificationAtom)
  return (
    <>
    <button>Notification({notification})</button>
    <button onClick={()=>{
      setNotification(notification+1)
    }}>increase</button>
    </>
  )
}
function App() {
  return (
    <RecoilRoot>
      <div style={{ padding: 12 }}>
        <h1>App</h1>
       <Notification/>
      </div>
      </RecoilRoot>
  

  );
}
/*function Buttons(){
  //const [count,setCount]=useRecoilState(countAtom);
  const setCount=useSetRecoilState(countAtom)
  return(
    <div>
      <button onClick={()=>{
        setCount(count=>count+1)
      }}>inc</button>
      <button onClick={()=>{
        setCount(count=>count+1)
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
function EvenOrOdd(){
  const count=useRecoilValue(evenSelector);
  return(
    <div>
      {count%2==0?"even":"odd"}
    </div>
  )
}
function Count(){
  return(
    <div>
    <CountRenderer/>
       <Buttons />
       <EvenOrOdd/>
    </div>
  )

}*/

export default App;
