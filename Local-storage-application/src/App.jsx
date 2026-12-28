import React, { useState } from "react";
import Card from "./components/Card";

const App = () => {
  const [userName, setUserName] = useState("");
  const [userRole, setUserRole] = useState("");
  const [imageURL, setImageURL] = useState("");
  const [userDescription, setUserDescription] = useState("");

  const localData = JSON.parse(localStorage.getItem("all-users")) || [];

  const [allUsers, setAllUsers] = useState(localData);

  const submitHandler = (e) => {
    e.preventDefault();

    const oldUsers = [...allUsers];

    oldUsers.push({ userName, userRole, userDescription, imageURL });

    setAllUsers(oldUsers);
    localStorage.setItem("all-users", JSON.stringify(oldUsers));

    setUserName("");
    setImageURL("");
    setUserRole("");
    setUserDescription("");
  };

  const removeButton = (idx) => {
    const copyUsers = [...allUsers];
    copyUsers.splice(idx, 1);
    setAllUsers(copyUsers);

    localStorage.setItem("all-users", JSON.stringify(copyUsers));
  };

  return (
    <div className="h-screen bg-black text-white">
      <form onSubmit={submitHandler} className="px-2 py-2 flex flex-wrap">
        <input
          required
          className="border-2 px-5 py-2 rounded outline-0 m-2 w-[48%]"
          type="text"
          placeholder="Enter your name"
          value={userName}
          onChange={(e) => {
            setUserName(e.target.value);
          }}
        />
        <input
          required
          className="border-2 px-5 py-2 rounded outline-0 m-2 w-[48%]"
          type="text"
          placeholder="Image URL"
          value={imageURL}
          onChange={(e) => {
            setImageURL(e.target.value);
          }}
        />
        <input
          required
          className="border-2 px-5 py-2 rounded outline-0 m-2 w-[48%]"
          type="text"
          placeholder="Enter role"
          value={userRole}
          onChange={(e) => {
            setUserRole(e.target.value);
          }}
        />

        <input
          required
          className="border-2 px-5 py-2 rounded outline-0 m-2 w-[48%]"
          type="text"
          placeholder="Enter Description"
          value={userDescription}
          onChange={(e) => {
            setUserDescription(e.target.value);
          }}
        />
        <button className="px-5 py-2 active:scale-99 rounded m-2 bg-emerald-700 w-[97%]">
          Create User
        </button>
      </form>

      <div className="px-4 py-10 gap-4 flex flex-wrap">
        {allUsers.map(function (elem, idx) {
          return (
            <Card elem={elem} key={idx} idx={idx} removeButton={removeButton} />
          );
        })}
      </div>
    </div>
  );
};

export default App;
