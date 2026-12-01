export class PayloadTooLarge extends Error {}
export async function readBoundedJson(request:Request,maxBytes:number):Promise<unknown>{
 const length=request.headers.get("content-length");
 if(length!==null&&Number(length)>maxBytes)throw new PayloadTooLarge();
 if(!request.body)throw new Error("Missing body");
 const reader=request.body.getReader(),decoder=new TextDecoder("utf-8",{fatal:true});
 let count=0,raw="";
 try{
  while(true){const {done,value}=await reader.read();if(done)break;count+=value.byteLength;if(count>maxBytes)throw new PayloadTooLarge();raw+=decoder.decode(value,{stream:true});}
  raw+=decoder.decode();return JSON.parse(raw);
 }catch(e){try{await reader.cancel();}catch{}throw e;}finally{reader.releaseLock();}
}
