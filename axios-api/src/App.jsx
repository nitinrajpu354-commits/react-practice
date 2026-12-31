import axios from "axios";
import { useEffect, useState } from "react";
import User from "./components/User";

const App = () => {
  const [allData, setAllData] = useState([]);

  async function getData() {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/users",
    );
    console.log(response.data);
    setAllData(response.data);
  }

  useEffect(function() {
    getData()
  }, [])

  return (
    <div className="p-2">
      <button
        onClick={getData}
        className="text-xl px-3 py-1 bg-emerald-600 rounded-2xl active:scale-97 cursor-pointer"
      >
        Get Data
      </button>
      <div className="grid grid-cols-3 gap-3 mt-4">
        {allData.map((elem, idx) => {
          return <div key={idx}>
            <User elem={elem}/>
          </div>
        })}
      </div>
    </div>
  );
};

export default App;
