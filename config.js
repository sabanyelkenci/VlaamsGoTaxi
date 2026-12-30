/* ENIGE PLEK OM INSTELLINGEN AAN TE PASSEN - overschrijf dit bestand niet bij updates van de pagina's.

   1) VGT_GKEY: uw Google Maps-sleutel (Google Cloud > Credentials). Plak ze tussen de aanhalingstekens.
   2) VGT_SCRIPT_URL: waar nieuwe reservaties naartoe gaan. Sinds 30-12-2026 is dat Ritradar (https://ritradar.be > Beheer > Reservaties).
      Terug naar de Google Sheet? Zet op de laatste regel VGT_SHEET_URL in plaats van VGT_RITRADAR_URL.
   3) VGT_SHEET_URL: het web app-adres van het Google Apps Script (Google Sheet). Nog gebruikt door Adminpage.html en voor oude
      reservatienummers met 2 cijfers.
   4) VGT_ACCOUNT: klantaccount (inloggen, Mijn ritten, bedrijven). Op false zetten = de site werkt zoals zonder account. */
window.VGT_GKEY="AIzaSyAbDMW4dWU6C8d9RD_IDgJ7K6lm6ndJQWU";
window.VGT_SHEET_URL="https://script.google.com/macros/s/AKfycbxVVxK7z_qXJTMM89h2JYY8oh7y64pkq16PI0NW2qZTLBjADj1s-6zlDnDM8bicPjGf/exec";
window.VGT_RITRADAR_URL="https://wyljnshjsokicthbukwj.supabase.co/functions/v1/vgt-site";
window.VGT_SCRIPT_URL=window.VGT_RITRADAR_URL;
window.VGT_ACCOUNT=true;
