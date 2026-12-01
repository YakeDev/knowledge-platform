import {researchKindLabels,researchStateLabels,type ResearchMeta} from "@/lib/research";
export function ResearchDetails({research:r}:{research:ResearchMeta}){
 return <section className="research-details" aria-label="Fiche méthodologique">
 <div className="eyebrow">LAB / RESEARCH RECORD</div><h2>Fiche méthodologique.</h2>
 <div className="lab-badges"><span>{researchKindLabels[r.kind]}</span><span>{researchStateLabels[r.state]}</span></div>
 <dl><dt>Question étudiée</dt><dd>{r.question}</dd><dt>Environnement</dt><dd>{r.environment}</dd><dt>Méthode</dt><dd>{r.method}</dd><dt>Limites</dt><dd>{r.limitations}</dd></dl>
 <h3>Éléments de preuve</h3>{r.evidence.length?<ul>{r.evidence.map((e,i)=><li key={i}>{e}</li>)}</ul>:<p>Ce protocole ne revendique aucun résultat expérimental.</p>}
 <p className="research-disclaimer">Le statut décrit les éléments documentés par la publication, et non une certification indépendante.</p>
 </section>;
}
