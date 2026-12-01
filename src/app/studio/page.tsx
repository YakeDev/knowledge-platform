import type {Metadata} from "next";
import {studioConfig,studioSession} from "@/lib/studio-auth";
import {StudioEditor} from "@/components/studio-editor";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"Editorial Studio",robots:{index:false,follow:false}};
export default async function StudioPage({searchParams}:{searchParams:Promise<{error?:string}>}){
 const c=studioConfig(),session=await studioSession(),p=await searchParams;
 return <section className="page-section"><div className="eyebrow">PRIVATE WORKSPACE / EDITORIAL</div><h1 className="page-title">Editorial Studio<span>.</span></h1><p className="page-intro">Préparer les articles, contrôler leurs métadonnées et soumettre les changements à la validation GitHub.</p>
 {!c?<div className="empty"><h2>Activation requise.</h2><p>Le Studio reste verrouillé tant que l'application GitHub et la configuration serveur ne sont pas installées.</p><a className="text-link" href="https://github.com/YakeDev/knowledge-platform">Administration GitHub →</a></div>:!session?<div className="empty"><h2>Connexion réservée à l’éditeur.</h2>{p.error&&<p>Authentification refusée ou expirée.</p>}<p>Connecte-toi avec le compte GitHub autorisé.</p><a className="primary-button" href="/api/studio/login">Se connecter avec GitHub →</a></div>:<><form action="/api/studio/logout" method="post"><button className="secondary-button" type="submit">Se déconnecter</button></form><StudioEditor/></>}
 </section>;
}
