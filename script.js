// NAVAGATION BAR
// Reference: Web Dev Tutorials. (2022). JavaScript - How to Create a Responsive Hamburger Menu with HTML, CSS, & JavaScript. Www.youtube.com. https://www.youtube.com/watch?v=flItyHiDm7E
//Note: Used Web Dev Tutorials to plan layout of HTML and CSS, with own tweaking for JavaScript to be relevant to my own layout. 

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav_menu");
const navOffsite = document.querySelector(".offsite");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
    navOffsite.classList.toggle("active");
  });
  
  document.querySelectorAll(".nav_webpage").forEach(n => {
    n.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
      navOffsite.classList.remove("active");
    });
  });


// DownButton
document.getElementById("downarrow").addEventListener("click", function() {
    window.location.href="#About_Me";
});


// Active Nav Link Indicator
// Reference: Codehal. (2023). How to Create an Active Nav Link on Scroll using HTML CSS and Javascript | Active Menu Class. Www.youtube.com. https://www.youtube.com/watch?v=UoE1hqfpXX0
// Note: Inspiration to learn how to use window.scrollY and section.offsetTop and heights. 

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav_menu a');

window.addEventListener('scroll', function() {
    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - sectionHeight / 8)) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href').slice(1) === currentSection);
    });
});


// TRANSCRIPT
const toggleButton = document.getElementById("transcript_toggle");
const transcript = document.getElementById("transcript");
var caretElement = document.querySelector('.caret');

toggleButton.addEventListener("click", function() {
  if (transcript.style.display === "block") {
    transcript.style.display = "none";
    caretElement.classList.toggle('caret-rotate');
  } else {
    transcript.style.display = "block";
    caretElement.classList.toggle('caret-rotate');
  }
});


// Help and Documentation
document.getElementById('hover_help').addEventListener('mouseenter', function() {
    document.getElementById('help').style.display = 'block';
});

document.getElementById('hover_help').addEventListener('mouseleave', function() {
    document.getElementById('help').style.display = 'none';
});




// CAROUSEL
document.addEventListener("DOMContentLoaded", function() {
    const preBtn = document.querySelector('.pre-btn');
    const nxtBtn = document.querySelector('.nxt-btn');
    const container = document.querySelector('.container');

    preBtn.addEventListener('click', function() {
        container.scrollLeft -= 400; 
    });

    nxtBtn.addEventListener('click', function() {
        container.scrollLeft += 400;
    });
});


// Employment Popup/Modal
const popupBuzzkid = document.getElementById("buzzkid");
const modalBuzzkid = document.getElementById("buzzkid_popup");
const closeBuzzkid = document.getElementById("close_buzzkid");
  
popupBuzzkid.addEventListener("click", function() {
    if (modalBuzzkid.style.display === "none") {
      modalBuzzkid.style.display = "block";
    } else {
      modalBuzzkid.style.display = "none";
    }
  })

  closeBuzzkid.addEventListener("click", function(){
    modalBuzzkid.style.display = "none";
});


const popupGlassons = document.getElementById("glassons");
const modalGlassons = document.getElementById("glassons_popup");
const closeGlassons = document.getElementById("close_glassons");
  
popupGlassons.addEventListener("click", function() {
    if (modalGlassons.style.display === "none") {
      modalGlassons.style.display = "block";
    } else {
      modalGlassons.style.display = "none";
    }
  })

  closeGlassons.addEventListener("click", function(){
    modalGlassons.style.display = "none";
});


const popupNextgen = document.getElementById("nextgen");
const modalNextgen = document.getElementById("nextgen_popup");
const closeNextgen = document.getElementById("close_nextgen");
  
popupNextgen.addEventListener("click", function() {
    if (modalNextgen.style.display === "none") {
      modalNextgen.style.display = "block";
    } else {
      modalNextgen.style.display = "none";
    }
  })

  closeNextgen.addEventListener("click", function(){
    modalNextgen.style.display = "none";
});


const popupCottonon = document.getElementById("cottonon");
const modalCottonon = document.getElementById("cottonon_popup");
const closeCottonon = document.getElementById("close_cottonon");
  
popupCottonon.addEventListener("click", function() {
    if (modalCottonon.style.display === "none") {
      modalCottonon.style.display = "block";
    } else {
      modalCottonon.style.display = "none";
    }
  })

  closeCottonon.addEventListener("click", function(){
    modalCottonon.style.display = "none";
});


const popupdegrees = document.getElementById("degrees");
const modaldegrees = document.getElementById("degrees_popup");
const closedegrees = document.getElementById("close_degrees");
  
popupdegrees.addEventListener("click", function() {
    if (modaldegrees.style.display === "none") {
      modaldegrees.style.display = "block";
    } else {
      modaldegrees.style.display = "none";
    }
  })

  closedegrees.addEventListener("click", function(){
    modaldegrees.style.display = "none";
});


const popupnab = document.getElementById("nab");
const modalnab = document.getElementById("nab_popup");
const closenab = document.getElementById("close_nab");
  
popupnab.addEventListener("click", function() {
    if (modalnab.style.display === "none") {
      modalnab.style.display = "block";
    } else {
      modalnab.style.display = "none";
    }
  })

  closenab.addEventListener("click", function(){
    modalnab.style.display = "none";
});

window.onclick = function(event) {
    
    if (event.target.classList.contains('modal')) {
        modalnab.style.display = "none";
        modaldegrees.style.display = "none";
        modalCottonon.style.display = "none";
        modalNextgen.style.display = "none";
        modalGlassons.style.display = "none";
        modalBuzzkid.style.display = "none";
    }
};


// Form 
// Reference: JavaScript Academy. (2021, October 10). Form validation using Javascript on the client side for beginners. YouTube. https://www.youtube.com/watch?v=CYlNJpltjMM&t=72s
// Note: Used to explore javascript codes such as preventDefault, success and error elements.
// Differences: After validation to change form to image of submission success, clear button function.

const form = document.getElementById('form');
const successMessage = document.getElementById('successMessage');

form.addEventListener('submit', function(event) {
  event.preventDefault();

  // Validate inputs
  const isValid = validateSubmission();

  if (isValid) {
    form.style.display = 'none';
    successMessage.style.display = 'block';
    successMessage.style.display = 'flex';
  } else {
    form.style.display = 'block';
    successMessage.style.display = 'none';
  }
});

  // Clear Button

document.getElementById('clear_button').addEventListener('click', function() {
    document.querySelectorAll('input, textarea').forEach(input => input.value = '');

    document.querySelectorAll('.error').forEach(error => error.innerText = '');

    document.querySelectorAll('.field').forEach(formField => {
      formField.classList.remove('success');
  }); 

  document.getElementById('form').style.display = 'block';  
  document.querySelector('.success_message').style.display = 'none';

});

const presentError = (input, errorMessage) => {
  const formField = input.parentElement;
  const errorDisplay = formField.querySelector('.error');

  errorDisplay.innerText = errorMessage;
  formField.classList.add('error');
  formField.classList.remove('success');
};

const presentSuccess = input => {
  const formField = input.parentElement;
  const errorDisplay = formField.querySelector('.error');

  errorDisplay.innerText = '';
  formField.classList.add('success');
  formField.classList.remove('error');
};

const validateSubmission = () => {
  const nameValue = document.getElementById('name').value.trim();
  const emailValue = document.getElementById('email').value.trim();
  const subjectValue = document.getElementById('subject').value.trim();
  const messageValue = document.getElementById('message').value.trim();

  let isValid = true;

  if (nameValue === '') {
    presentError(document.getElementById('name'), "Name is required");
    isValid = false;
  } else if (nameValue.length < 2) {
    presentError(document.getElementById('name'), "Name must be at least 2 characters");
    isValid = false;
  } else {
    presentSuccess(document.getElementById('name'));
  }

  if (emailValue === '') {
    presentError(document.getElementById('email'), "Email is required");
    isValid = false;
  } else if (!validEmail(emailValue)) {
    presentError(document.getElementById('email'), "Provide a valid email address");
    isValid = false;
  } else {
    presentSuccess(document.getElementById('email'));
  }

  if (subjectValue === '') {
    presentError(document.getElementById('subject'), "Subject is required");
    isValid = false;
  } else if (subjectValue.split(' ').length < 2) {
    presentError(document.getElementById('subject'), "Subject must be at least 2 words in length");
    isValid = false;
  } else {
    presentSuccess(document.getElementById('subject'));
  }

  if (messageValue === '') {
    presentError(document.getElementById('message'), "Message is required");
    isValid = false;
  } else if (messageValue.split(' ').length < 5) {
    presentError(document.getElementById('message'), "Message must be at least 5 words in length");
    isValid = false;
  } else {
    presentSuccess(document.getElementById('message'));
  }

  return isValid;
};

const validEmail = email => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};
