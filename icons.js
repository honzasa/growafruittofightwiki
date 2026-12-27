// Volitelné náhrady obrázků. Příklad: "fruits/dragon": "icons/dragon.webp"
// Stejně lze použít číselné ID dostupné v datech, např. "89096831169201": "icons/karate.webp".
const images={}
const paths={
fruits:'M12 8C1 2 0 17 7 21c2 1 4-1 5-1s3 2 5 1C24 17 23 2 12 8Zm0 0Q11 3 8 2m4 5q0-6 7-5-1 5-7 5M7 11q-2 2-1 4',
gear:'M12 2c2 2 5 3 9 4v6q0 6-9 10-9-4-9-10V6q6-1 9-4Zm0 4v11',
swords:'m3 3 4 1 12 12-3 3L4 7 3 3Zm11 17 6-6m-2 4 4 4M14 7l3-3 4-1-1 4-3 3m-7 7-3 3-3-3 3-3m-3 0 6 6m-4-2-4 4',
shells:'M5 18C-7-2 30-2 19 18l-4 2H9l-4-2ZM12 5v14M6 7l4 12M18 7l-4 12M7 20v2h10v-2',
mutations:'M3 9 7 3h10l4 6-9 12L3 9Zm0 0h18M9 3 7 9l5 12 5-12-2-6',
boss:'M8 21h8l1-4c7-2 5-15-5-15S0 15 7 17l1 4Zm2-1v-2m4 2v-2M6 11a2 2 0 1 0 4 0 2 2 0 1 0-4 0m8 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
styles:'M13 2 4 14h7l-1 8 10-13h-7z',
races:'M8 14C0 14 0 21 0 21h16s0-7-8-7Zm-4-7a4 4 0 1 0 8 0 4 4 0 1 0-8 0m12-4a4 4 0 0 1 0 8m2 3q5 1 5 7',
items:'M3 7 12 2l9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10M8 4l9 5',
quests:'M7 17V4Q7 2 5 2H4Q2 2 2 5h5m-2-3h12q3 0 3 4v13q0 3-3 3H7q-3 0-3-5h12q0 5 2 5M10 7h6m-6 4h4',
tables:'M12 6Q8 2 2 4v15q6-2 10 2 4-4 10-2V4q-6-2-10 2v15',
rank:'M3 20V10h5v10H3Zm6 0V4h6v16H9Zm7 0v-7h5v7h-5Z',
build:'M3 6h3m5 0h10M3 12h10m5 0h3M3 18h3m5 0h10M6 6a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m7 6a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M6 18a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0',
compare:'M12 3v18m-5 0h10M2 6h20M6 6l-4 9q4 4 8 0L6 6Zm12 0-4 9q4 4 8 0l-4-9Z',
calc:'M5 2h14v20H5zM8 6h8m-8 5h.2m3.8 0h.2m3.8 0h.2M8 15h.2m3.8 0h.2m3.8 0h.2M8 18h.2m3.8 0h4',
saved:'M5 21V5q0-2 2-2h10q2 0 2 2v16l-7-5z',
search:'M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0m12 5 6 6',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
list:'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13',
menu:'M3 5h18M3 12h18M3 19h18',close:'M5 5l14 14M5 19 19 5',about:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0m10 5v-6m0-4v.1',
Hats:'M4 13 6 6Q7 2 12 4q6-2 6 2l2 7M4 13Q-3 16 6 19t14-1q4-3 0-5Q12 16 4 13Z',
Shirts:'M7 3 2 7l3 5 2-1v10h10V11l2 1 3-5-5-4q-5 6-10 0Z',
Glasses:'M2 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0m12 0a4 4 0 1 0 8 0 4 4 0 1 0-8 0m-4 0h4M2 13l3-8m17 8-3-8',
Faces:'M3 4q9 5 18 0v7q0 7-9 11-9-4-9-11V4Zm4 7 2 1m6 0 2-1m-7 5h4',
Necks:'M2 3q10 20 20 0M12 13l-4 4 4 5 4-5z',Backs:'M9 3h6q1 10 6 16l-7 2-2-5-2 5-7-2Q8 13 9 3Z',Tails:'M4 20Q22 20 16 3 26 10 18 19 12 24 4 20Z'
}
const I=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+(paths[k]||paths.items)+'"/></svg>'
