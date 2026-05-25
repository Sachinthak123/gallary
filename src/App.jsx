import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./components/Card";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(0)

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=10`,
    );

    const data = response.data;

    // console.log(data);

    setUserData(data);
  };

  useEffect(() => {
    getData();
  }, [index]);

  let printUserData = <h3 className="text-red-600 text-7xl font-bold absolute  top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">LOADING...</h3>;

  if (userData.length > 0) {
    printUserData = userData.map((elem, idx) => {
      return (
        <div>
          <Card key={idx} elem={elem} /> 
        </div>
      );
    });
  }

  return (
    <div className="bg-black h-screen overflow-auto p-10 text-white">
      <h1 className="font-bold text-4xl flex justify-center underline mb-6">My Gallary</h1>

      <div className="flex gap-10 flex-wrap">{printUserData}</div>

      <div className="flex items-center justify-center p-6 gap-6">
        <button 
        style={{opacity: index!==1 ? 0.5 : 1}}
        className="bg-blue-600 px-4 py-2 rounded-lg active:scale-95 cursor-pointer "
        
        onClick={()=>{
          if (index>=1) {
            setIndex(index-1)
            setUserData([])
          }
        }}
        >
          Prev
        </button>
        <h4>Page {index + 1}</h4>
        <button 
        
        className="bg-blue-600 px-4 py-2 rounded-lg active:scale-95 cursor-pointer"

        onClick={()=>{
          setUserData([])
          setIndex(index+1)
        }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
