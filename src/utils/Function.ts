export function textslicer(text:string,max:number=150){
if(text.length>50) return `${text.slice(0,max)} ...`;
return text
}