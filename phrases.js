/* Phrase bank for the Phrases tab.
   Emptied on purpose. The next bank gets built once T and Claude agree on what belongs in it.
   Format, one entry per line: phrase | meaning | example | tags | formal version | origin | note */
(function(){
const RAW=``;
const ORIG={AAVE:'AAVE',Ball:'Drag and ballroom',Now:'Current slang',Every:'Everyday'};
window.PHRASES=RAW.split('\n').map(l=>l.trim()).filter(Boolean).map((l,i)=>{const [p,m,e,t,f,o,n]=l.split(' | ');
  return{id:i,p,m,e,t:(t||'').split(',').map(x=>x.trim()).filter(Boolean),f:f||'',o:ORIG[o]||o||'',n:n||''}});
window.PHRASE_CHECK=[];
})();
