//---================ Responsive Navigation============


  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navbar = document.getElementById('navbar');

  // মোবাইল মেনু ওপেন/ক্লোজ
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('toggle');
  });

  // মোবাইলে কোনো মেনু আইটেমে ক্লিক করলে মেনু অটোমেটিক বন্ধ হয়ে যাবে
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      hamburger.classList.remove('toggle');
    });
  });

  // স্ক্রল ইফেক্ট
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
	
//---================ Contact us section============
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
contactForm.addEventListener('submit', function(e) {
e.preventDefault(); // পেজ রিলোড হওয়া আটকাবে
const name = document.getElementById('fullName').value.trim();
const phone = document.getElementById('phone').value.trim();
const email = document.getElementById('email').value.trim();
const message = document.getElementById('message').value.trim();
// সাধারণ ভ্যালিডেশন চেক
if (!name || !phone || !email || !message) {
formStatus.className = 'form-status error';
formStatus.textContent = 'Please fill in all required fields (*) before submitting.';
return;
}
// ইমেইল ফরম্যাট চেক
const emailPattern = /^[^\s@]+@[^\s@]+.[^\s@]+$/;
if (!emailPattern.test(email)) {
formStatus.className = 'form-status error';
formStatus.textContent = 'Please enter a valid email address.';
return;
}
// সফল সাবমিশন মেসেজ দেখানো
formStatus.className = 'form-status success';
formStatus.textContent = Thank you, ${name}! Your inquiry has been received. Our representative will contact you shortly.;
// ফর্ম রিসেট করা
contactForm.reset();
// ৬ সেকেন্ড পর মেসেজটি হাইড করা
setTimeout(() => {
formStatus.style.display = 'none';
formStatus.className = 'form-status';
}, 6000);
});
//---================ footer section js ==========

  document.addEventListener("DOMContentLoaded", function () {
    // ১. বর্তমান সাল আপডেট
    const yearElement = document.getElementById("currentYear");
    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }

    // ২. Back to Top বাটন ফাংশন (সব ব্রাউজারের জন্য)
    const backToTopBtn = document.getElementById("backToTop");
    
    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", function (e) {
        e.preventDefault();
        
        // স্মুথ স্ক্রলিং
        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });

        // ফলব্যাক (যদি কোনো ব্রাউজারে smooth কাজ না করে)
        document.body.scrollTop = 0; 
        document.documentElement.scrollTop = 0; 
      });
    }
  });
//---================ Responsive Navigation============
// চ্যাট উইন্ডো ওপেন ও ক্লোজ করার ফাংশন
// ১. অ্যানিমেটেড বাটনে ক্লিক করলে চ্যাট বক্স ওপেন/ক্লোজ হবে
function toggleChatBox() {
  const chatWindow = document.getElementById('chatWindow');
  const chatToggler = document.getElementById('chatToggler');
  const chatTooltip = document.getElementById('chatTooltip');
  const userInput = document.getElementById('userInput');

  chatWindow.classList.toggle('active');
  chatToggler.classList.toggle('open');

  if (chatWindow.classList.contains('active')) {
    chatTooltip.style.display = 'none';
    userInput.focus();
  } else {
    chatTooltip.style.display = 'block';
  }
}

// ২. AI বটের উত্তর দেওয়ার লজিক
function getBotResponse(input) {
  const text = input.toLowerCase();

  if (text.includes('hello') || text.includes('hi') || text.includes('salam') || text.includes('hey')) {
    return "Hello! How can I assist you today? You can ask me about our upcoming, ongoing, or completed projects.";
  } 
  else if (text.includes('ongoing') || text.includes('running')) {
    return "Our active <strong>Ongoing Projects</strong>:<br>1. <em>The Emerald Residences</em> (Dhanmondi)<br>2. <em>Horizon Trade Center</em> (Banani)<br>3. <em>PrimeHaven Heights</em> (Uttara).";
  } 
  else if (text.includes('upcoming') || text.includes('new')) {
    return "Our <strong>Upcoming Projects</strong> launching soon:<br>1. <em>PrimeHorizon Crown</em> (Gulshan 2)<br>2. <em>Prime Business Hub</em> (Bashundhara R/A).";
  } 
  else if (text.includes('completed') || text.includes('ready')) {
    return "We have handed over 45+ landmarks including <em>PrimeHorizon Skyview</em> (Baridhara) and <em>Prime Corporate Tower</em> (Tejgaon).";
  } 
  else if (text.includes('price') || text.includes('cost') || text.includes('sq ft') || text.includes('flat')) {
    return "Apartment prices depend on location and size (2,150 to 3,500 Sq. Ft.). Please call us at <strong>+880 1700-000000</strong> for a brochure.";
  } 
  else if (text.includes('location') || text.includes('address') || text.includes('office')) {
    return "Our Corporate Office: <strong>Level 12, PrimeHorizon Tower, Gulshan Avenue, Dhaka-1212</strong>.";
  } 
  else if (text.includes('contact') || text.includes('phone') || text.includes('number') || text.includes('call')) {
    return "Sales Hotline: <strong>+880 1700-000000</strong><br>Email: <strong>info@primehorizondevelopments.com</strong>";
  } 
  else {
    return "Thank you for reaching out! Please call our property advisor at <strong>+880 1700-000000</strong> or use our Contact form for details.";
  }
}

// ৩. চ্যাট বক্সে মেসেজ দেখানো
function appendMessage(text, className) {
  const chatBody = document.getElementById('chatBody');
  const msgDiv = document.createElement('div');
  msgDiv.className = `message ${className}`;
  msgDiv.innerHTML = text;
  chatBody.appendChild(msgDiv);
  chatBody.scrollTop = chatBody.scrollHeight;
  return msgDiv;
}

// ৪. মেসেজ পাঠানো
function handleSendMessage(customText = null) {
  const userInput = document.getElementById('userInput');
  const chatBody = document.getElementById('chatBody');
  const messageText = customText || userInput.value.trim();
  
  if (!messageText) return;

  appendMessage(messageText, 'user-msg');
  if (!customText) userInput.value = '';

  const typingIndicator = appendMessage('PrimeHorizon AI is typing...', 'bot-msg typing');

  setTimeout(() => {
    chatBody.removeChild(typingIndicator);
    const reply = getBotResponse(messageText);
    appendMessage(reply, 'bot-msg');
  }, 650);
}

// ৫. কুইক বাটনে ক্লিক করলে মেসেজ যাবে
function sendQuickReply(topic) {
  handleSendMessage(topic);
}

// ৬. Enter কী চাপলে মেসেজ যাবে
function handleEnterKey(event) {
  if (event.key === 'Enter') {
    handleSendMessage();
  }
}
