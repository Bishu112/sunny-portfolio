/* Offline, rule-based answers using information already on Sunny's portfolio. */
(function () {
  'use strict';
  if (document.getElementById('sunny-chat')) return;

  var widget = document.createElement('div');
  widget.id = 'sunny-chat';
  if (document.querySelector('.whatsapp-float')) widget.className = 'sunny-chat--right';
  widget.innerHTML = [
    '<section class="sc-panel" id="sunny-chat-panel" aria-labelledby="sunny-chat-title" hidden>',
    '<div class="sc-header"><div><h2 class="sc-title" id="sunny-chat-title">Quick answers</h2><p class="sc-subtitle">Automated help, not a live chat</p></div>',
    '<button class="sc-close" type="button" aria-label="Close quick answers">&times;</button></div>',
    '<div class="sc-log" role="log" aria-label="Chat messages" aria-live="polite" aria-relevant="additions"></div>',
    '<div class="sc-prompts" aria-label="Suggested questions">',
    '<button class="sc-prompt" type="button" data-topic="services">Services</button>',
    '<button class="sc-prompt" type="button" data-topic="work">Previous work</button>',
    '<button class="sc-prompt" type="button" data-topic="area">Service area</button>',
    '<button class="sc-prompt" type="button" data-topic="quote">Request a quote</button>',
    '</div>',
    '<form class="sc-compose" aria-label="Ask a question">',
    '<input class="sc-input" type="text" maxlength="400" aria-label="Your question" placeholder="Type a question" autocomplete="off">',
    '<button class="sc-send" type="submit">Ask</button></form>',
    '<div class="sc-links" aria-label="Contact options"><a href="contact.html#enquiryHeading">Contact form</a><a href="tel:+447833903546">Call Sunny</a><a href="https://wa.me/447833903546" target="_blank" rel="noopener noreferrer">WhatsApp</a></div>',
    '</section>',
    '<button class="sc-launcher" type="button" aria-controls="sunny-chat-panel" aria-expanded="false">',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H8l-5 2 1.5-4A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8 11h8M8 14h5"/></svg>Quick answers</button>'
  ].join('');
  document.body.appendChild(widget);

  var panel = widget.querySelector('.sc-panel');
  var launcher = widget.querySelector('.sc-launcher');
  var closeButton = widget.querySelector('.sc-close');
  var input = widget.querySelector('.sc-input');
  var log = widget.querySelector('.sc-log');
  var form = widget.querySelector('.sc-compose');
  var messages = {
    welcome: 'Hi! I can answer a few questions about this portfolio. I am an automated assistant, not Sunny. Messages stay on this page and are not sent to Sunny. For a personal reply, use a contact option below.',
    services: 'Sunny lists general construction, electrical installation, plumbing, carpentry, fire alarm systems, renovation and property maintenance. Visit the Services page for more detail, or contact Sunny to discuss your project.',
    work: 'Sunny’s portfolio describes experience in building services and furniture work. Project details are being prepared. See the Experience and Projects pages, or contact Sunny for relevant examples.',
    area: 'Sunny is based in London and welcomes enquiries for projects across London and Greater London. Please contact Sunny to check your specific location.',
    quote: 'To request a quote, use the contact form below or call or WhatsApp Sunny. Include your project details and location so Sunny can discuss what is needed. Prices and availability need to be confirmed directly.',
    contact: 'You can use the contact form, call +44 7833 903546, email sunnyrs839@gmail.com or use WhatsApp. Choose a contact option below.',
    uncertain: 'I cannot confirm that from the portfolio. Please contact Sunny directly using the form, phone or WhatsApp below.',
    unknown: 'I can help with basic questions about services, work, service area and requesting a quote. For anything else, please contact Sunny directly using the options below.'
  };
  var prompts = {services:'What services are offered?',work:'What work has Sunny done?',area:'Which areas are covered?',quote:'How can I request a quote?'};

  function addMessage(speaker, text) {
    var message = document.createElement('div');
    message.className = 'sc-message' + (speaker === 'You' ? ' sc-message--user' : '');
    var label = document.createElement('span');
    label.className = 'sc-speaker';
    label.textContent = speaker;
    var body = document.createElement('span');
    body.textContent = text;
    message.appendChild(label);
    message.appendChild(body);
    log.appendChild(message);
    while (log.children.length > 60) log.removeChild(log.firstChild);
    log.scrollTop = log.scrollHeight;
  }

  function findTopic(question) {
    var q = question.toLowerCase().replace(/[’‘]/g, "'");
    // Do not guess about credentials, safety, availability, or specific prices.
    if (/\b(insurance|insured|licen[cs]e[ds]?|certif(?:ied|icate|ication)?s?|qualifications?|accredit(?:ed|ation)|guarantee|warrant(?:y|ies)|gas|boiler|urgent|emergency|emergencies|24\s*(?:\/|hours?|hr)|weekends?|tomorrow|today|availability|available|opening hours|response time|how long|how soon|when can|price list|hourly rate|fixed price|how much|cost|charge|fee|prices?|rates?|salary)\b/.test(q)) return 'uncertain';
    if (/\b(how (?:do|can|should) i (?:fix|repair|install|wire|plumb)|diy|electrocut|sparking|smell gas|leak(?:ing)? gas)\b/.test(q)) return 'uncertain';
    if (/\b(quote|quotation|estimate|hire|book|enquir(?:y|ies)|request)\b/.test(q)) return 'quote';
    if (/\b(contact|call|telephone|phone|email|e-mail|whatsapp|reach|get in touch)\b/.test(q)) return 'contact';
    if (/\b(area|areas|where|location|locations|london|cover|coverage|travel|postcode|based|local)\b/.test(q)) return 'area';
    if (/\b(service|services|offer|offers|provide|provides|do you do|does sunny do|work do|construction|builder|building|electric(?:al|ian|ity)?|wiring|plumb(?:ing|er)?|pipe|carpentr(?:y|ies)|carpenter|joinery|fire alarm|renovat(?:ion|e)|maintenance|repair|interior)\b/.test(q)) return 'services';
    if (/\b(project|projects|portfolio|work|experience|examples|gallery|furniture)\b/.test(q)) return 'work';
    return 'unknown';
  }

  function answer(question, topic) {
    var clean = question.trim().slice(0, 400);
    if (!clean) return;
    addMessage('You', clean);
    addMessage('Assistant', messages[topic || findTopic(clean)]);
  }
  function setOpen(open) {
    panel.hidden = !open;
    launcher.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('sunny-chat-open', open);
    if (open) input.focus();
    else launcher.focus();
  }
  addMessage('Assistant', messages.welcome);
  launcher.addEventListener('click', function () { setOpen(panel.hidden); });
  closeButton.addEventListener('click', function () { setOpen(false); });
  panel.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); setOpen(false); }
  });
  widget.querySelector('.sc-prompts').addEventListener('click', function (event) {
    var button = event.target.closest('button[data-topic]');
    if (button && prompts[button.dataset.topic]) answer(prompts[button.dataset.topic], button.dataset.topic);
  });
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var question = input.value;
    input.value = '';
    answer(question);
    input.focus();
  });
})();
