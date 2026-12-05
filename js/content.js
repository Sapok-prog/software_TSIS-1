/* Requirement identifiers are retained from the assignment brief.
   The uploaded reference archive did not contain the source TSIS specification text. */
window.PORTFOLIO_CONTENT = {
  requirements: [
    ...Array.from({length:8},(_,i)=>({id:`FR-${String(i+1).padStart(2,'0')}`,type:'fr',label:'Source wording not supplied'})),
    ...Array.from({length:6},(_,i)=>({id:`NFR-${String(i+1).padStart(2,'0')}`,type:'nfr',label:'Source wording not supplied'})),
    ...Array.from({length:6},(_,i)=>({id:`US-${String(i+1).padStart(2,'0')}`,type:'us',label:'Source wording not supplied'})),
    ...Array.from({length:9},(_,i)=>({id:`AC-${String(i+1).padStart(2,'0')}`,type:'ac',label:'Source wording not supplied'})),
    ...Array.from({length:6},(_,i)=>({id:`BL-${String(i+1).padStart(2,'0')}`,type:'bl',label:'Source wording not supplied'}))
  ]
};
