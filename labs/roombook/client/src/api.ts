let csrf='';
export async function api(path:string,options:RequestInit={}){
 const response=await fetch(`/api${path}`,{...options,credentials:'same-origin',headers:{'Content-Type':'application/json',...(csrf?{'X-CSRF-Token':csrf}:{}),...options.headers}});
 const data=response.status===204?null:await response.json();if(!response.ok)throw new Error(`${response.status}: ${data?.error??'REQUEST_FAILED'}`);
 if(data?.csrf)csrf=data.csrf;return data;
}
