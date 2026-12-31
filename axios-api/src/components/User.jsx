const User = (props) => {
  const clr1 = Math.floor(Math.random() * 256);
  const clr2 = Math.floor(Math.random() * 256);
  const clr3 = Math.floor(Math.random() * 256);

  return (
    <div style={{backgroundColor: `rgb(${clr1},${clr2},${clr3})`}} className="flex flex-col items-center justify-center text-white text-2xl p-4 rounded-xl h-70">
      <h1>{props.elem.username}</h1>
      <h2>{props.elem.name}</h2>
      <h3>{props.elem.email}</h3>
    </div>
  );
};

export default User;
