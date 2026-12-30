import axios from "axios";
import { useState } from "react";

const App = () => {

  const [allData, setAllData] = useState([])

  async function getData() {
    const response = await axios.get('https://jsonplaceholder.typicode.com/users');
    console.log(response.data)
    setAllData(response.data)
  }

  return (
    <div className="p-2">
      <button
        onClick={getData}
        className="text-xl px-3 py-1 bg-emerald-600 rounded-2xl active:scale-97 cursor-pointer"
      >
        Get Data
      </button>
      {allData.map((elem, idx) => {
        return <h1 className="text-black text-2xl" key={idx}>{elem.name}</h1>
      })}
    </div>
  );
};

export default App;
