export const researchKinds = ["experiment","analysis","project","research-note"] as const;
export type ResearchKind = typeof researchKinds[number];
export const researchStates = ["planned","observed","reproduced"] as const;
export type ResearchState = typeof researchStates[number];
export type ResearchMeta = {kind:ResearchKind;state:ResearchState;question:string;environment:string;method:string;limitations:string;evidence:string[]};
export const researchKindLabels:Record<ResearchKind,string>={experiment:"Expérimentation",analysis:"Analyse technique",project:"Projet logiciel","research-note":"Note de recherche"};
export const researchStateLabels:Record<ResearchState,string>={planned:"Protocole proposé",observed:"Observations documentées",reproduced:"Résultat reproduit"};
export function parseResearch(value:unknown):ResearchMeta|undefined{
 if(value===undefined)return undefined;
 if(!value||typeof value!=="object"||Array.isArray(value))throw new Error("Invalid research metadata");
 const r=value as Record<string,unknown>;
 if(!researchKinds.includes(r.kind as ResearchKind)||!researchStates.includes(r.state as ResearchState))throw new Error("Invalid research kind or state");
 function required(key:string){const v=r[key];if(typeof v!=="string"||!v.trim())throw new Error("Missing research "+key);return v.trim();}
 const evidence=r.evidence??[];
 if(!Array.isArray(evidence)||!evidence.every((x:unknown)=>typeof x==="string"&&x.trim().length>0))throw new Error("Invalid research evidence");
 if(r.state!=="planned"&&!evidence.length)throw new Error("Observed or reproduced results require evidence");
 if(r.state==="planned"&&evidence.length)throw new Error("Planned research cannot claim result evidence");
 return {kind:r.kind as ResearchKind,state:r.state as ResearchState,question:required("question"),environment:required("environment"),method:required("method"),limitations:required("limitations"),evidence:evidence.map((s:string)=>s.trim())};
}
