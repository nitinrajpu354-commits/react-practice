const User = (props) => {
  return (
    <div className="bg-gray-800 text-white p-4 rounded-xl h-50">
        <h1>{props.elem.username}</h1>
        <h2>{props.elem.name}</h2>
        <h3>{props.elem.address.city}</h3>
    </div>
  )
}

export default User