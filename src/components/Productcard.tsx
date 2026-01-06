import { textslicer } from "../utils/Function";
import type { IProduct } from "../interfaces";
import Button from "./Button";
import Imageurl from "./Imageurl";
import Color from "./Color";

interface IProps {
  product:IProduct,
  setEditproduct:(product:IProduct)=>void,
openEditModal:(value:boolean)=>void,
setindex:(value:number)=>void,
index:number
setRemovemodal:(value:boolean)=>void
}
const Productcard = ({ product,setEditproduct,openEditModal,setindex,index,setRemovemodal}: IProps) => {
  const{title,imageURL,category,description,price}=product
   const rendercolor = product.colors.map((color) => {
      return (
        <Color
        
          color={color}
          key={color}
        />
      );
    });
    const onEdit = () => {
      setEditproduct(product)
      openEditModal(true)
      setindex(index)
    }
    const onDelete=(() => {
setEditproduct(product)
setRemovemodal(true)      
    }
    )
  return (
    <div className="border-2 border-gray-500 rounded-md p-3 max-w-sm md:max-w-lg md:mx-0 flex flex-col ">

      <Imageurl className="w-80 h-50"
        imageurl={imageURL}
        alt="productname"
      />

      <h3>{title}</h3>

      <p>
        {textslicer(description)}
      </p>

      <div className="flex mt-3 gap-2">
      <div className="flex flex-wrap items-center gap-2 mt-4">
            {rendercolor}
          </div>
      </div>

      <div className="flex justify-between items-center mt-3">
        <span>${price}</span>
        <Imageurl
          className="w-5 h-5 rounded-full"
          imageurl={category.imageURL}
          alt="productname"
        />
      </div>

      
      <div className="mt-auto">
        <div className="grid grid-cols-2 gap-2 mt-3">
          <Button onClick={
            onEdit
          }
           className="bg-indigo-400" width="w-full">
            Edit
          </Button>
          <Button onClick={onDelete}
           className="bg-red-600" width="w-full">
            Delete
          </Button>
        </div>
      </div>

    </div>
    
  );
};


export default Productcard;
