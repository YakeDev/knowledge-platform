import { ArrowRight, LogOut, LogIn } from "lucide-react";
import type {Metadata} from "next";
import {studioConfig,studioSession} from "@/lib/studio-auth";
import {StudioEditor} from "@/components/studio-editor";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"Editorial Studio",robots:{index:false,follow:false}};
export default async function StudioPage({searchParams}:{searchParams:Promise<{error?:string}>}){
 const c=studioConfig(),session=await studioSession(),p=await searchParams;
 return <section className="page-section"><div className="eyebrow">PRIVATE WORKSPACE / EDITORIAL</div><h1 className="page-title">Editorial Studio<span>.</span></h1><p className="page-intro">Préparer les articles, contrôler leurs métadonnées et soumettre les changements à la validation GitHub.</p>
 {!c?<div className="empty"><h2>Activation requise.</h2><p>Le Studio reste verrouillé tant que l'application GitHub et la configuration serveur ne sont pas installées.</p><a className="text-link" href="https://github.com/YakeDev/knowledge-platform" target="_blank" rel="noopener noreferrer">Administration GitHub <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/><span className="sr-only"> (nouvel onglet)</span></a></div>:!session?<div className="empty"><h2>Connexion réservée à l’éditeur.</h2>{p.error&&<p>Authentification refusée ou expirée.</p>}<p>Connecte-toi avec le compte GitHub autorisé.</p><a className="primary-button" href="/api/studio/login"><LogIn size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/> Se connecter avec GitHub</a></div>:<><form action="/api/studio/logout" method="post"><button className="secondary-button" type="submit"><LogOut size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/> Se déconnecter</button></form><div className="empty"><h2>Audience Analytics</h2><p>Visiteurs uniques, pages vues, pays, sources de trafic et appareils. Les statistiques sont consultables dans Vercel après activation.</p><a className="text-link" href="https://vercel.com/yakedevs-projects/yakedev/analytics" target="_blank" rel="noopener noreferrer">Consulter les statistiques <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/><span className="sr-only"> (nouvel onglet)</span></a></div><StudioEditor/></>}
 </section>;
}
