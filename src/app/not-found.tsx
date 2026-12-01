import { ArrowRight } from "lucide-react";
import Link from "next/link";
export default function NotFound(){return <section className="page-section"><div className="eyebrow">404 / NOT FOUND</div><h1 className="page-title">Page introuvable<span>.</span></h1><p className="page-intro">Cette ressource n’est pas disponible.</p><Link className="primary-button" href="/library">Retour à la bibliothèque <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></Link></section>;}
