"use client";
import { Copy, Check, CircleAlert } from "lucide-react";
import { useRef, useState, useEffect, type ComponentPropsWithoutRef } from "react";
export function CodeBlock({children,...props}:ComponentPropsWithoutRef<"pre">) {
  const ref = useRef<HTMLPreElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [status,setStatus] = useState("Copier");
  const [language,setLanguage] = useState("CODE");
  useEffect(()=>{
    const code = ref.current?.querySelector("code");
    const lang = [...(code?.classList ?? [])].find(c=>c.startsWith("language-"));
    if(lang) setLanguage(lang.slice(9).toUpperCase());
    return ()=>{if(timer.current) clearTimeout(timer.current);};
  },[]);
  async function copy() {
    try {
      if (!ref.current) return;
      await navigator.clipboard.writeText(ref.current.textContent ?? "");
      setStatus("Copié !");
    } catch {setStatus("Échec — sélectionnez le code");}
    if(timer.current) clearTimeout(timer.current);
    timer.current=setTimeout(()=>setStatus("Copier"),2500);
  }
  return <div className="code-block"><div className="code-toolbar"><span>{language}</span><button type="button" data-copy-state={status==="Copié !"?"success":status==="Copier"?"idle":"error"} onClick={copy} aria-label="Copier le bloc de code">{status==="Copié !" ? <Check size={14} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/> : status==="Copier" ? <Copy size={14} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/> : <CircleAlert size={14} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/>} {status}</button><span className="sr-only" role="status">{status==="Copier"?"":status}</span></div><pre {...props} ref={ref} tabIndex={0} role="region" aria-label={language==="CODE"?"Bloc de code défilable":"Bloc de code "+language+" défilable"}>{children}</pre></div>;
}
