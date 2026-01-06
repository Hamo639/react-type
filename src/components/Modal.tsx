import {  Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { Fragment, type ReactNode } from 'react'

interface IProps{
  Closemodal:()=> void
  isOpen:boolean
  title?:string,
  children:ReactNode

}
const Modal=({Closemodal,isOpen,title,children}:IProps) => {
  
  return (
    <Fragment>
     

      <Dialog open={isOpen} as="div" className="relative z-10 focus:outline-none " onClose={Closemodal} __demoMode>
        <div className="fixed inset-0 bg-black/30 backdrop-blur-xs" >
          <div className="flex min-h-full items-center justify-center p-4 ">
            <DialogPanel
              transition
              className="w-full max-w-md rounded-xl  p-6  duration-300 ease-out bg-white"            >

                     <DialogTitle  as="h3" className="text-lg font-medium text-black">
                     {title}
              </DialogTitle>
             
         <div>
                                {children}

         </div>
             
             
            </DialogPanel>

          </div>
        </div>
      </Dialog>
    </Fragment>
  )
}
export default Modal