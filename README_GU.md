# સુરક્ષિત AI Backend — આગળનું પગલું

Cloudflare Worker માં backend code જ મૂકવાનો છે; website ના `public/app.js` માં API key ક્યારેય ન મૂકવી.

આ ZIP માં Workerનું live AI code સામેલ નથી કારણ કે model/provider અને account billing/access ચકાસ્યા વગર API સફળ થશે એવું કહેવું યોગ્ય નથી. આગળના તબક્કામાં:
1. Worker માં `POST /chat` route તૈયાર કરવો.
2. API key ને Cloudflare Secrets માં `OPENAI_API_KEY` તરીકે જ રાખવી.
3. Worker ને ફક્ત તમારી GitHub Pages origin પરથી request સ્વીકારવા ગોઠવવો.
4. frontend ને Worker URL સાથે જોડવો અને વાસ્તવિક પ્રશ્નથી પરીક્ષણ કરવું.

API key અહીં, GitHub, અથવા public JavaScript માં ક્યારેય ન લખશો.
