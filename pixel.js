// Meta Pixel for the website only (the app has none): a page view, plus a click on any element with data-px="EventName".
// Off until the pixel from Spotline's own business portfolio exists; the old personal one must not run here.
const PIXEL_ID = '';
if (PIXEL_ID) {
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', PIXEL_ID);
  fbq('track', 'PageView');
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-px]');
    if (el) fbq('trackCustom', el.dataset.px, { page: location.pathname });
  });
}
