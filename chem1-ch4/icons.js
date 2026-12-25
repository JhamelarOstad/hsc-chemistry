// Small pictures for the cards. Ico("pc:x g:100 mL") = a beaker with solute and total.
const Ico=(()=>{
 const S=(w,h,b)=>`<svg class="ico" viewBox="0 0 ${w} ${h}" aria-hidden="true" font-family="'Roboto Flex',Roboto,sans-serif" font-weight="650" text-anchor="middle">${b}</svg>`;
 const O={pc:(a,b)=>S(150,96,`<path d="M28 22V80Q28 90 38 90H78Q88 90 88 80V22" fill="none" stroke="#C9BCE6" stroke-width="3"/><path d="M29.500 38H86.500V80Q86.500 88.500 78 88.500H38Q29.500 88.500 29.500 80Z" fill="#7C3AED88"/><rect x="40" y="62" width="36" height="22" rx="8" fill="#F9D27A"/><text x="58" y="78" fill="#2B1A00" font-size="14">${a}</text><path d="M96 38H102V89H96" fill="none" stroke="#F0ABFC" stroke-width="2.4"/><text x="108" y="69" fill="#F3EEFF" font-size="14" text-anchor="start">${b}</text>`)};
 return k=>{const [n,...a]=k.split(":");return O[n](...a)}})();
