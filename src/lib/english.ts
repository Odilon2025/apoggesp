import translations from "@/data/enTranslations.json";
const dictionary=translations as Record<string,string>;
export function isTranslated(value?:string|null){return !value||Object.prototype.hasOwnProperty.call(dictionary,value.trim());}
export function translatePublished(value?:string|null){return value?isTranslated(value)?dictionary[value.trim()]:value:"";}
