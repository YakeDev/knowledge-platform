import { ArrowRight, LogOut, LogIn } from "lucide-react";
import type {Metadata} from "next";
import {studioConfig,studioSession} from "@/lib/studio-auth";
import Link from "next/link";
import {ThemeToggle} from "@/components/theme";
import {StudioEditor} from "@/components/studio-editor";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"Editorial Studio",robots:{index:false,follow:false}};
export default async function StudioPage({searchParams}:{searchParams:Promise<{error?:string}>}){
 const c=studioConfig(),session=await studioSession(),p=await searchParams;
 return <section className="studio-page"><header className="studio-topbar"><Link href="/studio" className="brand">YAKEDEV<span>.</span></Link><span className="eyebrow">EDITORIAL STUDIO</span><div className="studio-top-actions"><Link className="text-link studio-view-site" href="/" aria-label="Voir le site public"><span>Voir le site</span> <ArrowRight size={16} aria-hidden="true"/></Link><ThemeToggle/>{session&&<form action="/api/studio/logout" method="post"><button className="studio-quiet" type="submit" aria-label="Se déconnecter"><LogOut size={16} aria-hidden="true"/> <span>Déconnexion</span></button></form>}</div></header>
 {!c?<div className="empty"><h1>Editorial Studio</h1><h2>Activation requise.</h2><p>Le Studio reste verrouillé tant que l'application GitHub et la configuration serveur ne sont pas installées.</p><a className="text-link" href="https://github.com/YakeDev/knowledge-platform" target="_blank" rel="noopener noreferrer">Administration GitHub <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/><span className="sr-only"> (nouvel onglet)</span></a></div>:!session?<div className="empty"><h1>Editorial Studio</h1><h2>Connexion réservée à l’éditeur.</h2>{p.error&&<p>Authentification refusée ou expirée.</p>}<p>Connecte-toi avec le compte GitHub autorisé.</p><a className="primary-button" href="/api/studio/login"><LogIn size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/> Se connecter avec GitHub</a></div>:<StudioEditor/>}
 </section>;
}
