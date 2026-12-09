/* Themes (map slices) and verdict rings (distance from the evidence) */
const CATS=[
 {n:"Shape of the world",c:"#ff8a3d"},
 {n:"Space travel hoaxes",c:"#bcd4ff"},
 {n:"Hidden objects and doom",c:"#ff4f8b"},
 {n:"Aliens and cover-ups",c:"#a98bff"},
 {n:"Nature of the cosmos",c:"#2fd6c3"},
 {n:"Alien beings",c:"#9be15d"},
 {n:"Spirits and the unseen",c:"#f0a8ff"},
 {n:"Secret projects and tech",c:"#5b8cff"},
 {n:"Lost worlds",c:"#d9a066"},
 {n:"Myths and legends",c:"#e8e8f0"}
];
const V=[
 {n:"Open science",r:3.4,c:"#2fd6c3",d:"A real question scientists are openly testing right now."},
 {n:"Untestable",r:6,c:"#e8d27a",d:"An idea nobody has found a way to check, for or against."},
 {n:"Misread science",r:8.6,c:"#ffb36b",d:"A genuine finding stretched into a claim it does not support."},
 {n:"Debunked",r:11.4,c:"#ff4f8b",d:"Contradicted by evidence, often evidence you can check yourself."}
];
/* Conspiracies proven by documents sit on the inner ring but are labelled separately */
const REAL={n:"Confirmed true",c:"#9be15d",d:"Proven by documents, hearings or investigations: a real conspiracy, not a theory."};
const VOF=t=>t.real?REAL:V[t.v];
/* The cases themselves live in data/theories/, one file per theme */
const T=[];
