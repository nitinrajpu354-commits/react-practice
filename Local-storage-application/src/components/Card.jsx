import React from "react";

const Card = (props) => {
  return (
    <div className="w-[23vw] rounded-xl p-4 flex flex-col items-center text-center bg-white">
      <img
        className="h-30 w-30 rounded-full object-top object-cover"
        src={props.elem.imageURL}
        alt=""
      />
      <h1 className="text-black text-3xl mt-2">{props.elem.userName}</h1>
      <h3 className="text-black text-xl mt-2">{props.elem.userRole}</h3>
      <p className="text-black text-sm mt-1">{props.elem.userDescription}</p>
      <button
        className="text-white bg-red-600 h-10 w-25 rounded-sm mt-3 active:scale-97"
        onClick={() => {
          props.removeButton(props.idx);
        }}
      >
        Remove
      </button>
    </div>
  );
};

export default Card;
