import type { InputHTMLAttributes } from "react"

interface IProps extends InputHTMLAttributes<HTMLInputElement>{

}
const Input = ( {...rest}: IProps) => {
  return (
    <div>
    <input {...rest} className="border shadow-xl border-gray-400 rounded-md p-2 w-full focus:border-2 focus:border-amber-600 focus:outline-0 text-xl" />
    </div>
  )
}

export default Input