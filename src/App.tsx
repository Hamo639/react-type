import { useState, type ChangeEvent, type FormEvent } from "react";
import Button from "./components/Button";
import Modal from "./components/Modal";
import Productcard from "./components/Productcard";
import { categories, colors, formInputsList, productList } from "./data";
import Input from "./components/Input";
import type { ICategory, IProduct } from "./interfaces";
import { validationProduct } from "./validation";
import Error from "./components/Error";
import Color from "./components/Color";
import { v4 as uuid } from "uuid";
import Menu from "./components/Menu";
import type { Productnameedit } from "./types/type";

function App() {
  // الشكل الافتراضي للمنتج (للاضافة أو التعديل)
  const defaultproduct = {
    id: "",
    title: "",
    description: "",
    imageURL: "",
    price: "",
    category: {
      imageURL: "",
      name: "",
    },
    colors: [],
  };

  // قائمة التصنيفات
  const category = categories;

  // التصنيف المختار في الفورم
  const [Selectedcategory, setSelectedcategory] = useState<ICategory>(
    category[3]
  );

  // قائمة المنتجات
  const [Product, setProduct] = useState<IProduct[]>(productList);

  // حالة مودال الإضافة
  const [isOpen, setIsOpen] = useState(false);

  // حالة مودال التعديل
  const [isOpenEditModal, setIsOpenEditModal] = useState(false);

  // حالة مودال التأكيد للحذف
  const [Removemodal, setRemovemodal] = useState(false);

  // الألوان المختارة مؤقتاً أثناء الإضافة أو التعديل
  const [tempcolor, settempcolor] = useState<string[]>([]);

  // حالة الفورم للإضافة
  const [input, setinput] = useState<IProduct>(defaultproduct);

  // حالة الفورم للتعديل
  const [Editproduct, setEditproduct] = useState<IProduct>(defaultproduct);

  // مؤشر المنتج الذي يتم التعديل عليه
  const [indexedit, setindexedit] = useState<number>(0);

  // الأخطاء في الفورم
  const [errors, seterrors] = useState({
    title: "",
    description: "",
    imageURL: "",
    price: "",
  });

  // تغير أي قيمة في فورم الإضافة
  const onChangehandler = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setinput({ ...input, [name]: value });

    // مسح الخطأ عند الكتابة
    seterrors({ ...errors, [name]: "" });
  };

  // تغير أي قيمة في فورم التعديل
  const onChangehandlerEdit = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setEditproduct({ ...Editproduct, [name]: value });

    // مسح الخطأ عند الكتابة
    seterrors({ ...errors, [name]: "" });
  };

  // ارسال الفورم لإضافة منتج جديد
  const submithandler = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // التحقق من الحقول المطلوبة
    const { title, description, price, imageURL } = input;
    const validationErrors = validationProduct({
      title,
      description,
      price,
      imageURL,
    });

    // إذا وجد أي خطأ، أوقف الإرسال
    const hasError = Object.values(validationErrors).some(
      (value) => value !== ""
    );

    if (hasError) {
      seterrors(validationErrors);
      return;
    }

    // إضافة المنتج للقائمة
    setProduct((prev) => [
      { ...input, id: uuid(), colors: tempcolor, category: Selectedcategory },
      ...prev,
    ]);

    // إعادة ضبط الفورم وإغلاق المودال
    setinput(defaultproduct);
    setIsOpen(false);
    settempcolor([]);
  };

  // ارسال الفورم لتعديل منتج موجود
  const submithandlerEdit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // نسخ القائمة لتعديل المنتج
    const updateproduct = [...Product];
    updateproduct[indexedit] = {
      ...Editproduct,
      colors: tempcolor.concat(Editproduct.colors),
    };

    // تحديث القائمة
    setProduct(updateproduct);

    // إعادة ضبط الفورم وإغلاق المودال
    setEditproduct(defaultproduct);
    setIsOpenEditModal(false);
    settempcolor([]);
  };

  // فتح مودال الإضافة
  function open() {
    setIsOpen(true);
  }

  // فتح مودال التعديل
  function openEditModal() {
    setIsOpenEditModal(true);
  }

  // غلق مودال التعديل
  function closeEditModal() {
    setIsOpenEditModal(false);
  }

  // عرض جميع المنتجات
  const renderProduct = Product.map((product, index) => (
    <Productcard
      key={product.id}
      product={product}
      openEditModal={openEditModal}
      setEditproduct={setEditproduct}
      setindex={setindexedit}
      index={index}
      setRemovemodal={setRemovemodal}
    />
  ));

  // عرض الحقول في فورم الإضافة
  const renderInput = formInputsList.map((product) => {
    return (
      <div key={product.id} className="flex flex-col gap-1">
        <label className="mb-2" htmlFor={product.id}>
          {product.label}
        </label>
        <Input
          type={product.type}
          id={product.id}
          name={product.name}
          value={input[product.name]}
          onChange={onChangehandler}
        />
        <Error msg={errors[product.name]} />
      </div>
    );
  });

  // عرض الألوان مع إمكانية الاختيار أو إزالة اللون
  const rendercolor = colors.map((color) => {
    return (
      <Color
        onClick={() => {
          if (tempcolor.includes(color)) {
            settempcolor((prev) => prev.filter((item) => item !== color));
            return;
          }

          if (Editproduct.colors.includes(color)) {
            settempcolor((prev) => prev.filter((item) => item !== color));
            return;
          }

          settempcolor((prev) => [...prev, color]);
        }}
        color={color}
        key={color}
      />
    );
  });

  // عرض الحقول في فورم التعديل
  const renderEditproduct = (
    id: string,
    label: string,
    name: Productnameedit
  ) => {
    return (
      <div key={id} className="flex flex-col gap-1">
        <label className="mb-2" htmlFor={id}>
          {label}
        </label>
        <Input
          type="text"
          id={id}
          name={name}
          value={Editproduct[name]}
          onChange={onChangehandlerEdit}
        />
        <Error msg={errors[name]} />
      </div>
    );
  };

  // حذف المنتج المختار
  const Removeproduct = () => {
    const filter = Product.filter((product) => product.id !== Editproduct.id);
    setProduct(filter);
    setRemovemodal(false);
  };

  return (
    <main className="mx-auto">
      {/* مودال إضافة منتج */}
      <Modal
        Closemodal={() => setIsOpen(false)}
        isOpen={isOpen}
        title={"Add Product"}
      >
        <form onSubmit={submithandler}>
          {renderInput}

          <Menu selected={Selectedcategory} setSelected={setSelectedcategory} />

          {/* عرض الألوان المختارة */}
          <div className="flex gap-2 mt-2 flex-wrap">
            {tempcolor.map((color, index) => (
              <div
                key={color}
                className="flex items-center justify-center rounded-md w-20 h-10"
                style={{ backgroundColor: color }}
              >
                {tempcolor[index]}
              </div>
            ))}
          </div>

          {/* اختيار الألوان */}
          <div className="flex flex-wrap items-center gap-2 mt-4">
            {rendercolor}
          </div>

          {/* أزرار الإرسال والإلغاء */}
          <div className="grid grid-cols-2 gap-2 mt-3">
            <Button
              type="submit"
              className="bg-indigo-500 hover:bg-indigo-300"
              width={"w-full"}
            >
              Submit
            </Button>

            <Button
              type="button"
              onClick={() => setIsOpen(false)}
              className="bg-gray-500 hover:bg-gray-300"
              width={"w-full"}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

      {/* مودال تعديل المنتج */}
      <Modal
        Closemodal={() => setIsOpenEditModal(false)}
        isOpen={isOpenEditModal}
        title={"Edit Product"}
      >
        <form onSubmit={submithandlerEdit}>
          {renderEditproduct("title", "Product Title", "title")}
          {renderEditproduct(
            "description",
            "Product Description",
            "description"
          )}
          {renderEditproduct("imageURL", "Product imageURL", "imageURL")}
          {renderEditproduct("price", "Product Price", "price")}

          {/* عرض الألوان المختارة في التعديل */}
          <div className="flex gap-2 mt-2 flex-wrap">
            {tempcolor.concat(Editproduct.colors).map((color) => (
              <div
                key={color}
                className="flex items-center justify-center rounded-md w-20 h-10"
                style={{ backgroundColor: color }}
              >
                {color}
              </div>
            ))}
          </div>

          {/* اختيار التصنيف */}
          <Menu
            selected={Editproduct.category}
            setSelected={(value) =>
              setEditproduct({ ...Editproduct, category: value })
            }
          />

          <div className="flex flex-wrap items-center gap-2 mt-4">
            {rendercolor}
          </div>

          {/* أزرار الإرسال والإلغاء */}
          <div className="grid grid-cols-2 gap-2 mt-3">
            <Button
              type="submit"
              className="bg-indigo-500 hover:bg-indigo-300"
              width={"w-full"}
            >
              Submit
            </Button>

            <Button
              onClick={closeEditModal}
              className="bg-gray-300 hover:bg-gray-500"
              width={"w-full"}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

      {/* مودال حذف المنتج */}
      <Modal
        Closemodal={() => setRemovemodal(false)}
        isOpen={Removemodal}
        title={"Remove Modal"}
      >
        <div className="ml-1">
          <h2 className="text-xl font-semibold text-red-600 mt-3">
            Confirm Delete
          </h2>

          <p className="text-gray-600">
            Are you sure you want to delete this product?
            <br />
            This action cannot be undone.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-3">
          <Button
            onClick={Removeproduct}
            className="bg-red-500 hover:bg-red-300"
            width={"w-full"}
          >
            Remove
          </Button>

          <Button
            onClick={() => setRemovemodal(false)}
            className="bg-gray-300 hover:bg-gray-500"
            width={"w-full"}
          >
            Cancel
          </Button>
        </div>
      </Modal>

      {/* زر بناء منتج جديد */}
      <div className="flex justify-center items-center">
        <Button
          onClick={open}
          className="bg-indigo-600 px-20 py-5 mt-4 font-bold text-xl"
        >
          Build Product
        </Button>
      </div>

      {/* عرض كل المنتجات */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 text-black gap-5 m-5 p-2 items-stretch">
        {renderProduct}
      </div>
    </main>
  );
}

export default App;
