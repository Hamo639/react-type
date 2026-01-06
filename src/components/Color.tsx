import type { HTMLAttributes } from "react"

interface IProps extends HTMLAttributes<HTMLSpanElement>{
color:string

}
const Color = ( {color,...rest}: IProps) => {
  return (
    <span className="w-5 h-5 block rounded-full cursor-pointer" style={{background:color}} {...rest} ></span>
  )
}

export default Color