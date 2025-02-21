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

export const UniqueId = (addon: any) => {
  const unique = Math.random().toString(25).slice(2)

  return `${unique}${addon}`
}

export const makeUniqueId = (length:number) => {
  let result = '';
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const charactersLength = characters.length;
  let counter = 0;
  while (counter < length) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
    counter += 1;
  }
  return result;
}

export const listWithUniqueId = (list:any) => {
  return list.map((res: any, i: number) => ({ ...res, id: UniqueId(i) }));
}


export const updateOrAdd = (arr: any, key: string, newItem: any) => {
  // get the new item key]

  // get the object have the same key
  const find = arr?.length && arr.find((item: any) => item[key] === newItem[key]);

  if (find && key) { // the find object is a reference type
    const ItemIndex = arr.findIndex((x: any) => x[key] === newItem[key]);
    arr[ItemIndex] = { ...find, ...newItem } // update the value
  } else {
    arr.push(newItem); // push new item if there is no object have the same key 
  }

  return arr;
}

export const getLocalStorage = (key:string) => {
  const localData:any = localStorage.getItem(key);
  return localData ? JSON.parse(localData) : "";
}

export const setLocalStorage = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
}

export const removeLocalStorageItem = (key: string) => {
  localStorage.removeItem(key);
}
