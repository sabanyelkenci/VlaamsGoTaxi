/* ENIGE PLEK OM INSTELLINGEN AAN TE PASSEN - overschrijf dit bestand niet bij updates van de pagina's.

   1) VGT_GKEY: uw Google Maps-sleutel (Google Cloud > Credentials). Plak ze tussen de aanhalingstekens.
   2) VGT_SCRIPT_URL: waar nieuwe reservaties naartoe gaan. Sinds 30-12-2026 is dat Ritradar (https://ritradar.be > Beheer > Reservaties).
      Terug naar de Google Sheet? Zet bij VGT_SCRIPT_URL dan VGT_SHEET_URL in plaats van VGT_RITRADAR_URL.
   3) VGT_SHEET_URL: het web app-adres van het Google Apps Script (Google Sheet). Nog gebruikt door Adminpage.html en voor oude
      reservatienummers met 2 cijfers.
   4) VGT_ACCOUNT: klantaccount (inloggen, Mijn ritten, bedrijven). Op false zetten = de site werkt zoals zonder account.
   5) VGT_GOOGLE_ID: "Doorgaan met Google" bij het inloggen: de Client ID uit Google Cloud (project VlaamsGoTaxi). Leeg = geen Google-knop.
      VGT_GOOGLE_BACK: het adres waar Google naar terugstuurt; moet precies zo in Google Cloud staan (Clients > Authorized redirect URIs). */
window.VGT_GKEY="AIzaSyAbDMW4dWU6C8d9RD_IDgJ7K6lm6ndJQWU";
window.VGT_SHEET_URL="https://script.google.com/macros/s/AKfycbxVVxK7z_qXJTMM89h2JYY8oh7y64pkq16PI0NW2qZTLBjADj1s-6zlDnDM8bicPjGf/exec";
window.VGT_RITRADAR_URL="https://wyljnshjsokicthbukwj.supabase.co/functions/v1/vgt-site";
window.VGT_SCRIPT_URL=window.VGT_RITRADAR_URL;
window.VGT_ACCOUNT=true;
window.VGT_GOOGLE_ID="963191760087-4lpor1caq7l6u51okiloisugla6ob9p1.apps.googleusercontent.com";
window.VGT_GOOGLE_BACK="https://vlaamsgotaxi.be/account.html";
