# Airsay Meet plugin pro Codex

Jeden společný plugin pro vlastní instalace Airsay Meet. Balíček nemá přednastavenou adresu, účet ani přístup k žádné instalaci. Připojení k vašemu vzdálenému MCP spravuje přímo Codex.

## Instalace

V PowerShellu s nainstalovaným Codex CLI:

```powershell
codex.cmd plugin marketplace add 88barcode88/airsay-meet --ref main --sparse .agents/plugins --sparse plugins/airsay-meet
codex.cmd plugin add airsay-meet@airsay-meet
```

Příkaz stáhne pouze marketplace a plugin; zdroj celé aplikace nepotřebujete. Pro pevnou verzi lze místo `main` použít tag `v0.4.0`. Znovu otevřete Codex. V detailu veřejného pluginu **Airsay Meet** spusťte nastavení; případně v novém chatu vyvolejte jeho skill `setup` a napište „Připoj moje Airsay Meet na https://vase-vosio.example“. Adresu příkladu nahraďte vlastní adresou.

Průvodce potřebuje Node.js 22 nebo novější. Z adresy vašeho webu načte veřejnou OAuth konfiguraci, zjistí vzdálený MCP endpoint a přidá ho do nativního nastavení Codexu pod názvem `vosio-<identifikátor>`. Potom se v prohlížeči přihlásíte svým účtem Airsay Meet a potvrdíte přístup. Nezadáváte Supabase ani Soniox klíče. Každý endpoint má samostatné připojení; existující připojení se nepřepisují.

Pokud Node podporuje `--use-system-ca`, průvodce použije tento přepínač pro důvěru systémovým certifikátům, například ve spravovaném Windows prostředí. Ověřování HTTPS zůstává zapnuté.

Například: „Najdi nahrávky z minulého týdne a shrň jejich uložené úkoly.“ Plugin pomáhá hledat přepisy a uložené AI výstupy a na výslovný požadavek upravovat názvy, mluvčí a stav úkolů. Přístup určuje váš účet a aktuální oprávnění serveru. Pokud máte více instalací, upřesněte, kterou chcete použít.

### Instalace ze ZIPu

Stáhněte `airsay-meet-plugin-0.4.0.zip` z [vydání](https://github.com/88barcode88/airsay-meet/releases), rozbalte ho do složky, kterou nebudete mazat, a přidejte ji:

```powershell
codex.cmd plugin marketplace add C:\cesta\ke\slozce
codex.cmd plugin add airsay-meet@airsay-meet
```

### Přechod z pluginu Vosio

Plugin se do verze 0.2.2 jmenoval `vosio@vosio-community`. Nový se nainstaluje vedle něj, proto starý odeberte. Připojení k serveru (`vosio-<identifikátor>`) i přihlášení zůstanou.

```powershell
codex.cmd plugin remove vosio@vosio-community
codex.cmd plugin marketplace remove vosio-community
```

## Co musí být připravené na serveru

Vaše instalace musí mít nasazené a zapnuté Airsay Meet MCP s osobním OAuth, automatickou registrací a discovery na `/.well-known/oauth-authorization-server`. Běžné přihlášení do webu samo o sobě nestačí. Veřejný repozitář obsahuje server i potřebné migrace; správce je nasadí a nakonfiguruje pro svou instalaci podle [českého návodu](SETUP.md). Plugin sám nevytváří infrastrukturu ani serverové klíče. [Podrobnosti](https://github.com/88barcode88/airsay-meet/blob/main/docs/api/vosio-plugin.md).

## Odpojení a aktualizace

Přístup odvolejte na `/mcp/connections` svého Airsay Meet. Odinstalování tohoto pluginu samo neodvolá serverový přístup ani nesmaže nativní MCP připojení v Codexu. Pro přesné připojení lze použít `codex.cmd mcp logout <nazev>` a `codex.cmd mcp remove <nazev>`.

```powershell
codex.cmd plugin marketplace upgrade airsay-meet
```

Upgrade obnovuje zvolený ref: pro `main` stáhne aktuální veřejnou verzi, pevný tag zachová své vydání. Pokud jste marketplace přidali se starším tagem, přidejte ho znovu s `--ref main` nebo novým tagem. Aktualizace veřejného balíčku nemění zvolenou instalaci ani její osobní přihlášení. Veřejná dostupnost balíčku na GitHubu neznamená publikaci do univerzálního katalogu OpenAI.
