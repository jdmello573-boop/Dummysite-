// Attach GA4 custom events to buttons and form
document.addEventListener('DOMContentLoaded', function(){
  let cta = document.getElementById('cta');
  let purchase = document.getElementById('purchase');
  let form = document.getElementById('contactForm');

  if(cta){
    cta.addEventListener('click', function(){
      gtag('event', 'cta_click', {
        'event_category': 'engagement',
        'event_label': 'homepage_cta',
      });
      alert('Event sent: cta_click');
    });
  }

  if(purchase){
    purchase.addEventListener('click', function(){
      gtag('event', 'purchase', {
        'value': 49.99,
        'currency': 'USD',
        'transaction_id': 'T' + Date.now()
      });
      alert('Fake purchase sent');
    });
  }

  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      gtag('event', 'contact_form_submit', {
        'event_category': 'form',
        'event_label': 'contact_page'
      });
      alert('Event sent: contact_form_submit');
    });
  }
});