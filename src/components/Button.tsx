import type { ButtonHTMLAttributes, ReactNode } from "react"

interface IProps extends ButtonHTMLAttributes<HTMLButtonElement> {
className?:string,
children:ReactNode,
width?:'w-full'|'w-fit'
}
const Button = ( {className,children,width,...rest}: IProps) => {
  return (
    <div>
<button className={`${className} ${width} p-3 rounded-md text-white cursor-pointer active:scale-80 transition duration-200 ease`} {...rest}>{children}</button>
    </div>
  )
}

export default Button