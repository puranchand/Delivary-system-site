import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const userDataByTitle = (listOfObj:any, title:string) => {

  const filterList:any = listOfObj.find((val:any) => {
    return val?.table?.toLowerCase() === title?.toLowerCase()
  })

  return filterList.data
}