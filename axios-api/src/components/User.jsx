const User = (props) => {
  return (
    <div className="flex flex-col items-center justify-center bg-blue-600 text-white p-4 rounded-xl h-70">
        <h1>{props.elem.username}</h1>
        <h2>{props.elem.name}</h2>
        <h3>{props.elem.email}</h3>
    </div>
  )
}

export default User