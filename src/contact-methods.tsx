export type ContactMethod='phone'|'telegram'|'whatsapp'|'max';
export const contactMethods: {id:ContactMethod;title:string;label:string;placeholder:string;hint:string}[]=[
 {id:'phone',title:'Телефон',label:'Номер телефона',placeholder:'+7 (___) ___-__-__',hint:'Укажите номер с кодом страны для обратного звонка.'},
 {id:'telegram',title:'Telegram',label:'Контакт в Telegram',placeholder:'@username, телефон или t.me/username',hint:'Номер телефона, @username или ссылка на профиль t.me.'},
 {id:'whatsapp',title:'WhatsApp',label:'Номер WhatsApp',placeholder:'+7 (___) ___-__-__',hint:'Номер телефона, к которому привязан WhatsApp.'},
 {id:'max',title:'MAX',label:'Контакт в MAX',placeholder:'Телефон, ID или ссылка max.ru',hint:'Номер телефона, ID или ссылка на профиль MAX.'},
];
const validPhone=(value:string)=>/^\+?[\d\s()\-]+$/.test(value)&&value.replace(/\D/g,'').length>=10&&value.replace(/\D/g,'').length<=15;
function profileUrl(value:string,host:string){try{const url=new URL(/^https?:\/\//i.test(value)?value:'https://'+value);return url.protocol==='https:'&&url.hostname===host&&!url.username&&!url.password&&url.pathname!=='/'&&url.pathname.length>1}catch{return false}}
export function validContact(value:string,method:ContactMethod){
 if(validPhone(value))return true;
 if(method==='telegram')return /^@[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(value)||profileUrl(value,'t.me');
 if(method==='max')return /^@?[a-zA-Z][a-zA-Z0-9_-]{2,63}$/.test(value)||profileUrl(value,'max.ru');
 return false;
}
export function ContactIcon({method}:{method:ContactMethod}){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">{method==='phone'?<path d="M8 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-4l-5-2-2 2c-2.6-1.3-4.7-3.4-6-6l2-2-2-5Z"/>:method==='telegram'?<><path d="m3 11 18-7-4 17-6-6-4 2 1-5 9-5-6 8"/><path d="m3 11 5 1"/></>:method==='whatsapp'?<><path d="M20.5 11.5a8.5 8.5 0 0 1-12 7.8L3 21l1.5-5A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M8 7c0 5 4 9 8 9l1-2-3-2-1 1-2-2 1-1-2-3H8Z"/></>:<><path d="M21 11a9 9 0 1 0-16 5.7L4 21l5-1.5A9 9 0 0 0 21 11Z"/><path d="M7 14V8l5 4 5-4v6"/></>}</svg>}
