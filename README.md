# Fruit Atlas
Česká fanouškovská wiki hry Grow a Fruit to Fight! Data vycházejí z dodaných konfigurací a Fruit Atlasu v0.2. Web nepotřebuje serverovou aplikaci ani sestavení.

## GitHub Pages
1. Rozbal ZIP. Vytvoř na GitHubu repozitář, například fruit-atlas. U GitHub Free použij veřejný repozitář pouze tehdy, když chceš obsah zveřejnit.
2. Pomocí Add file / Upload files nahraj obsah archivu přímo do kořene větve main. Soubor index.html musí být vedle app.js a dalších souborů. Potvrď Commit changes.
3. V Settings / Pages zvol Deploy from a branch, větev main a složku / (root). Ulož přes Save. Odkaz po nasazení najdeš na stejné stránce.
4. Adresa bude obvykle https://UZIVATEL.github.io/fruit-atlas/ a detail ovoce má například koncovku #fruits/dragon.

Dokumentace https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Lokální spuštění
Otevři index.html v prohlížeči. Celá složka musí zůstat pohromadě. Uložení sbírky, buildu a vlastních DPS měření využívá localStorage daného prohlížeče a adresy. Při otevření ze souboru se podpora místního ukládání může lišit.

## Jak dodat vlastní ikony
Ve výchozím stavu plody používají 49 vlastních ilustrací v souboru fruits.webp. Pro ostatní položky jsou připravené symboly. Obrázky ze hry lze přidat, pokud máš oprávnění k použití. Přidej PNG nebo WebP do složky icons. V icons.js nahraď řádek const images={} například tímto zápisem

    const images={
      "fruits/dragon":"icons/dragon.webp",
      "gear/gaido-s-cape":"icons/gaido.webp",
      "89096831169201":"icons/karate.webp"
    }

Klíč položky zkopíruj z adresy za #. Číselné ID funguje u záznamů s polem icone, nyní u bojových stylů. Přiřazení přes adresu položky má přednost. Nikam se automaticky neposílají dotazy na Roblox. Když obrázek chybí, zobrazí se výchozí ikona. Po změně nahraj také obrázky i upravený soubor.

## Data
data.js obsahuje lokální katalog. Při výměně ikon nebo úpravě plodů zachovej jejich pořadí, obrázky jsou v mřížce 7 × 7. Neznámé hodnoty ponechej null. Metodika je v sekci O wiki. Tier listy mimo měřené DPS jsou orientační. Podrobné popisy jsou v jazyce hry.
