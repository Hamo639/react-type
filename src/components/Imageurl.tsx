interface IProps{
imageurl:string,
alt:string
className?:string
}
const Imageurl = ( {imageurl,alt,className}: IProps) => {
  return (
    <div>
<img
        src={imageurl}
        alt={alt}
        className={className}
      />
    </div>
  )
}

export default Imageurl