/* Meta Pixel di Ricciolina.
   Inserisci qui l'ID del pixel (Gestione eventi → Origini dati). Finché è vuoto non parte nulla.
   Gli acquisti arrivano anche dal server (Conversions API, api/conferma-ordine.js) con lo stesso
   event_id, così Meta li conta una volta sola. */
window.MD_PIXEL_ID = '';
(function () {
  window.mdTrack = function () {};
  if (!window.MD_PIXEL_ID) return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', window.MD_PIXEL_ID);
  fbq('track', 'PageView');
  window.mdTrack = function (evento, dati, eventId) {
    try { eventId ? fbq('track', evento, dati || {}, { eventID: eventId }) : fbq('track', evento, dati || {}); } catch (e) {}
  };
})();
