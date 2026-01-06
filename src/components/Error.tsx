interface IProps{
msg:string
}
const Error = ( {msg}: IProps) => {
  return msg?<h1 className="text-red-500 font-bold mb-3">{msg}</h1>:null
   
  
}

export default Error