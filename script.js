function openModal(title, desc, pdfLink) {
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalDesc").innerText = desc;
  document.getElementById("pdfBtn").href = pdfLink;

  document.getElementById("notesModal").style.display = "block";
}



// =====> Open Join Rankers Modal
function openJoinModal() {
  document.getElementById("joinModal").style.display = "flex";
}

function closeJoinModal() {
  document.getElementById("joinModal").style.display = "none";
}

// ======> OPEN MODAL
function openJoinModal() {
  document.getElementById("joinModal").style.display = "flex";
}

//======> CLOSE MODAL
function closeJoinModal() {
  document.getElementById("joinModal").style.display = "none";
}

// =====> FORM SUBMIT 
function openJoinModal() {
  document.getElementById("joinModal").style.display = "flex";
}

function closeJoinModal() {
  document.getElementById("joinModal").style.display = "none";
}

function sendToWhatsApp() {
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let cls = document.getElementById("class").value;

  // WhatsApp URL (Auto Message)
  let url = `https://api.whatsapp.com/send?phone=918595781558&text=New Enquiry:%0AName: ${name}%0APhone: ${phone}%0AClass: ${cls}`;

  window.open(url, "_blank");
}


// =====> CONTACT
document.getElementById('whatsappForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('studentName').value.trim();
  const phone = document.getElementById('studentPhone').value.trim();
  const studentClass = document.getElementById('studentClass').value.trim();
  const message = document.getElementById('studentMessage').value.trim();

  if (!name || !phone || !studentClass) {
    alert('कृपया सभी आवश्यक फ़ील्ड भरें! / Please fill all required fields!');
    return;
  }

  let whatsappMessage = `*🎓 New Inquiry - Ranker Academy*%0A%0A`;
  whatsappMessage += `*Name:* ${name}%0A`;
  whatsappMessage += `*Phone:* ${phone}%0A`;
  whatsappMessage += `*Class/Course:* ${studentClass}%0A`;

  if (message) {
    whatsappMessage += `*Message:* ${message}`;
  }

  const whatsappNumber = '918595781558';
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  window.open(whatsappURL, '_blank');

  this.reset();
  alert('✅ Message sent! WhatsApp opening...');
});

document.querySelectorAll('.social-btn').forEach(btn => {
  btn.addEventListener('mouseenter', function () {
    this.style.animation = 'pulse 0.6s ease-in-out';
  });

  btn.addEventListener('mouseleave', function () {
    this.style.animation = '';
  });

  btn.addEventListener('click', function (e) {
    let ripple = document.createElement('span');
    ripple.classList.add('ripple');
    this.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  });
});


// ======> search active krne ke liye 
// MENU TOGGLE (PHONE)
document.getElementById("menuIcon").addEventListener("click", () => {
  document.getElementById("nav-links").classList.toggle("active");
});

// SEARCH TOGGLE (PHONE)
document.getElementById("searchIcon").addEventListener("click", () => {
  const search = document.getElementById("searchInput");
  if (search.style.display === "block") {
    search.style.display = "none";
  } else {
    search.style.display = "block";
    search.focus();
  }
});

// SEARCH + HIGHLIGHT (DESKTOP + PHONE)
function removeHighlight(element) {
  element.innerHTML = element.innerText;
}

function highlightText(element, text) {
  const regex = new RegExp(`(${text})`, "gi");
  element.innerHTML = element.innerText.replace(
    regex,
    `<span class="highlight">$1</span>`
  );
}

function searchContent() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const items = document.querySelectorAll(".search-item");

  items.forEach(item => {
    removeHighlight(item);
    const text = item.innerText.toLowerCase();

    if (input !== "" && text.includes(input)) {
      item.style.display = "block";
      highlightText(item, input);

      const accordionBody = item.closest(".accordion-body");
      if (accordionBody) accordionBody.style.display = "block";

      const noteCard = item.closest(".note-card");
      if (noteCard) noteCard.style.display = "block";
    } else if (input === "") {
      item.style.display = "";
    } else {
      item.style.display = "none";
    }
  });
}

//=====> NCERT CLASS 1 to 10th 
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".class-box").forEach(c => c.style.display = "none");
  document.querySelectorAll(".subject-box").forEach(s => s.style.display = "none");
  document.querySelectorAll(".medium-box").forEach(m => m.style.display = "none");
});

// OPEN A CLASS
function openClass(id) {
  document.querySelectorAll(".class-box").forEach(c => {
    c.style.display = "none";
  });
  document.getElementById(id).style.display = "block";

  // When class opens → hide all its subjects & mediums
  document.querySelectorAll(".subject-box").forEach(s => s.style.display = "none");
  document.querySelectorAll(".medium-box").forEach(m => m.style.display = "none");
}

// OPEN A SUBJECT
function openSubject(id) {
  document.querySelectorAll(".subject-box").forEach(s => {
    s.style.display = "none";
  });
  document.getElementById(id).style.display = "block";

  // Hide all mediums when subject changes
  document.querySelectorAll(".medium-box").forEach(m => m.style.display = "none");
}

// OPEN A MEDIUM
function openMedium(id) {
  document.querySelectorAll(".medium-box").forEach(m => {
    m.style.display = "none";
  });
  document.getElementById(id).style.display = "block";
}



// ======> NCERT CLASS 11TH & 12TH 
let currentState = {
  class: null,
  stream: null,
  subject: null,
  medium: null
};

const subjects = {
  'Arts': ['History', 'Political Science', 'Geography'],
  'Commerce': ['Accountancy', 'Business Studies', 'Economics'],
  'Science': ['Physics', 'Chemistry', 'Mathematics']
};

const chapters = {
  'Physics': [
    'Chapter 1: Physical World',
    'Chapter 2: Units and Measurements',
    'Chapter 3: Motion in a Straight Line'
  ],
  'Chemistry': [
    'Chapter 1: Some Basic Concepts of Chemistry',
    'Chapter 2: Structure of Atom',
    'Chapter 3: Classification of Elements'
  ],
  'Mathematics': [
    'Chapter 1: Sets',
    'Chapter 2: Relations and Functions',
    'Chapter 3: Trigonometric Functions'
  ],
  'History': [
    'Chapter 1: Early Societies',
    'Chapter 2: Writing and City Life',
    'Chapter 3: An Empire Across Three Continents'
  ],
  'Political Science': [
    'Chapter 1: Constitution: Why and How?',
    'Chapter 2: Rights in the Indian Constitution',
    'Chapter 3: Election and Representation'
  ],
  'Geography': [
    'Chapter 1: Geography as a Discipline',
    'Chapter 2: The Origin and Evolution of the Earth',
    'Chapter 3: Interior of the Earth'
  ],
  'Accountancy': [
    'Chapter 1: Introduction to Accounting',
    'Chapter 2: Theory Base of Accounting',
    'Chapter 3: Recording of Transactions-I'
  ],
  'Business Studies': [
    'Chapter 1: Nature and Purpose of Business',
    'Chapter 2: Forms of Business Organisation',
    'Chapter 3: Private, Public and Global Enterprises'
  ],
  'Economics': [
    'Chapter 1: Introduction',
    'Chapter 2: Theory of Consumer Behaviour',
    'Chapter 3: Production and Costs'
  ]
};

function selectClass(cls) {
  currentState.class = cls;
  document.getElementById('selectedClass').textContent = cls + 'th';
  hideAll();
  document.getElementById('streamSection').classList.remove('hidden');
}

function selectStream(stream) {
  currentState.stream = stream;
  document.getElementById('bcClass').textContent = currentState.class + 'th';
  document.getElementById('bcStream').textContent = stream;

  const subjectGrid = document.getElementById('subjectGrid');
  subjectGrid.innerHTML = '';

  subjects[stream].forEach(subject => {
    const card = document.createElement('div');
    card.className = 'card';
    card.onclick = () => selectSubject(subject);
    card.innerHTML = `<h3>${subject}</h3>`;
    subjectGrid.appendChild(card);
  });

  hideAll();
  document.getElementById('subjectSection').classList.remove('hidden');
}

function selectSubject(subject) {
  currentState.subject = subject;
  document.getElementById('bcClass2').textContent = currentState.class + 'th';
  document.getElementById('bcStream2').textContent = currentState.stream;
  document.getElementById('bcSubject').textContent = subject;

  hideAll();
  document.getElementById('mediumSection').classList.remove('hidden');
}

function selectMedium(medium) {
  currentState.medium = medium;
  document.getElementById('bcClass3').textContent = currentState.class + 'th';
  document.getElementById('bcStream3').textContent = currentState.stream;
  document.getElementById('bcSubject2').textContent = currentState.subject;
  document.getElementById('bcMedium').textContent = medium;

  const chapterList = document.getElementById('chapterList');
  chapterList.innerHTML = '';

  const chaps = chapters[currentState.subject] || [];
  chaps.forEach((chapter, index) => {
    const li = document.createElement('li');
    li.className = 'chapter-item';
    li.innerHTML = `
            <span class="chapter-title">${chapter}</span>
            <div class="btn-group">
                <button class="view-btn" onclick="viewPDF('${chapter}', ${index})">View PDF</button>
                <button class="download-btn" onclick="downloadPDF('${chapter}', ${index})">Download</button>
            </div>
        `;
    chapterList.appendChild(li);
  });

  hideAll();
  document.getElementById('chapterSection').classList.remove('hidden');
}

function viewPDF(chapter, index) {
  // YAHA APNE PDF KI LINK DAAL DENA
  const pdfUrl = `chapter1.pdf`;

  document.getElementById('pdfBreadcrumb').textContent =
    `Class ${currentState.class}th > ${currentState.stream} > ${currentState.subject} > ${currentState.medium} > ${chapter}`;
  document.getElementById('pdfTitle').textContent = chapter;
  document.getElementById('pdfViewer').src = pdfUrl;

  hideAll();
  document.getElementById('pdfSection').classList.remove('hidden');
}

function downloadPDF(chapter, index) {
  // YAHA APNE PDF KI LINK DAAL DENA
  const pdfUrl = `https://www.africau.edu/images/default/sample.pdf`;
  const fileName = `${currentState.subject}_${chapter.replace(/[^a-zA-Z0-9]/g, '_')}_${currentState.medium}.pdf`;

  const link = document.createElement('a');
  link.href = pdfUrl;
  link.download = fileName;
  link.target = '_blank';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  alert(`Downloading: ${chapter} (${currentState.medium})`);
}

function goBack(to) {
  hideAll();

  switch (to) {
    case 'class':
      currentState = { class: null, stream: null, subject: null, medium: null };
      document.getElementById('classSection').classList.remove('hidden');
      break;
    case 'stream':
      currentState.stream = null;
      currentState.subject = null;
      currentState.medium = null;
      document.getElementById('streamSection').classList.remove('hidden');
      break;
    case 'subject':
      currentState.subject = null;
      currentState.medium = null;
      document.getElementById('subjectSection').classList.remove('hidden');
      break;
    case 'medium':
      currentState.medium = null;
      document.getElementById('mediumSection').classList.remove('hidden');
      break;
    case 'chapter':
      document.getElementById('chapterSection').classList.remove('hidden');
      break;
  }
}

function hideAll() {
  document.querySelectorAll('.section').forEach(section => {
    section.classList.add('hidden');
  });
}

// 11th 12th
/* ===============================
   NCERT NOTES – ISOLATED SCRIPT
   =============================== */
/* =====================================
   NCERT NOTES – INSIDE script.js (SAFE)
   ===================================== */

const notesState = {
  class: "",
  stream: "",
  subject: "",
  medium: "",
  chapter: ""
};

const n = id => document.getElementById(id);

function notesHideAll() {
  [
    "notesClassSection",
    "notesStreamSection",
    "notesSubjectSection",
    "notesMediumSection",
    "notesChapterSection",
    "notesPdfSection"
  ].forEach(id => n(id).classList.add("hidden"));
}

function notesSelectClass(cls) {
  notesState.class = cls;
  notesHideAll();
  n("notesSelectedClass").innerText = cls;
  n("notesStreamSection").classList.remove("hidden");
}

function notesSelectStream(stream) {
  notesState.stream = stream;
  notesHideAll();
  n("notesBcClass").innerText = notesState.class;
  n("notesBcStream").innerText = stream;
  n("notesSubjectSection").classList.remove("hidden");
  notesLoadSubjects();
}

function notesLoadSubjects() {
  const subjects = {
    Science: ["Physics", "Chemistry", "Maths", "Biology"],
    Commerce: ["Accountancy", "Business Studies", "Economics"],
    Arts: ["History", "Political Science", "Geography"]
  };

  const grid = n("notesSubjectGrid");
  grid.innerHTML = "";

  subjects[notesState.stream].forEach(sub => {
    const div = document.createElement("div");
    div.className = "card";
    div.textContent = sub;
    div.onclick = () => notesSelectSubject(sub);
    grid.appendChild(div);
  });
}

function notesSelectSubject(subject) {
  notesState.subject = subject;
  notesHideAll();
  n("notesBcClass2").innerText = notesState.class;
  n("notesBcStream2").innerText = notesState.stream;
  n("notesBcSubject").innerText = subject;
  n("notesMediumSection").classList.remove("hidden");
}

function notesSelectMedium(medium) {
  notesState.medium = medium;
  notesHideAll();
  n("notesBcClass3").innerText = notesState.class;
  n("notesBcStream3").innerText = notesState.stream;
  n("notesBcSubject2").innerText = notesState.subject;
  n("notesBcMedium").innerText = medium;
  n("notesChapterSection").classList.remove("hidden");
  notesLoadChapters();
}

function notesLoadChapters() {
  const list = n("notesChapterList");
  list.innerHTML = "";

  for (let i = 1; i <= 12; i++) {
    const li = document.createElement("li");
    li.textContent = `Chapter ${i}`;
    li.onclick = () =>
      notesOpenPDF(`chapter-${i}.pdf`, `Chapter ${i}`);
    list.appendChild(li);
  }
}

function notesOpenPDF(pdfFile, chapterName) {
  notesState.chapter = chapterName;
  notesHideAll();

  n("notesPdfSection").classList.remove("hidden");

  n("notesPdfTitle").innerText =
    `${notesState.subject} – ${chapterName} Notes`;

  n("notesPdfBreadcrumb").innerText =
    `Class ${notesState.class} › ${notesState.stream} › ${notesState.subject} › ${notesState.medium} › ${chapterName}`;

  const pdfPath = `notes-pdf/${pdfFile}`;
  n("notesPdfViewer").src = pdfPath;

  notesAddDownloadBtn(pdfPath);
}

function notesAddDownloadBtn(pdfPath) {
  let btn = document.getElementById("notesDownloadBtn");

  if (!btn) {
    btn = document.createElement("a");
    btn.id = "notesDownloadBtn";
    btn.innerText = "⬇ Download PDF";
    btn.href = pdfPath;
    btn.download = "";
    btn.style.display = "inline-block";
    btn.style.margin = "15px 0";
    btn.style.padding = "10px 18px";
    btn.style.background = "#4f46e5";
    btn.style.color = "#fff";
    btn.style.borderRadius = "8px";
    btn.style.textDecoration = "none";

    n("notesPdfSection").insertBefore(btn, n("notesPdfTitle"));
  } else {
    btn.href = pdfPath;
  }
}

function notesGoBack(step) {
  notesHideAll();
  if (step === "class") n("notesClassSection").classList.remove("hidden");
  if (step === "stream") n("notesStreamSection").classList.remove("hidden");
  if (step === "subject") n("notesSubjectSection").classList.remove("hidden");
  if (step === "medium") n("notesMediumSection").classList.remove("hidden");
  if (step === "chapter") n("notesChapterSection").classList.remove("hidden");
}


// // ✅ BAS YAHA APNI PDF LINKS DAALO
const pdfLinks = {
  9: {
    Maths: {
      English: {
        'Number Systems': 'pdf/9th.maths.ch1.pdf',
        'Polynomials': 'pdf/9th.maths.ch2.pdf',
        'Coordinate Geometry': 'pdf/9th.maths.ch3.pdf',
        'Linear Equations in Two Variables': 'pdf/9th.maths.ch4.pdf',
        'Introduction to Euclids Geometry': 'pdf/9th.maths.ch5.pdf',
        'Lines and Angles': 'pdf/9th.maths.ch6.pdf',
        'Triangles': 'pdf/9th.maths.ch7.pdf',
        'Quadrilaterals': 'pdf/9th.maths.ch8.pdf',
        'Circles': 'pdf/9th.maths.ch9.pdf',
        "Heron's Formula": 'pdf/9th.maths.ch10.pdf',
        'Surface Areas and Volumes': 'pdf/9th.maths.ch11.pdf',
        'Statistics': 'pdf/9th.maths.ch12.pdf'
      },
      Hindi: {
        'संख्या पद्धति': 'path/to/class9-maths-hindi-ch1.pdf',
        'बहुपद': 'path/to/class9-maths-hindi-ch2.pdf'
      }
    },
    Science: {
      English: {
        'Matter in Our Surroundings': 'path/to/class9-science-ch1.pdf'
      },
      Hindi: {
        'हमारे आस-पास के पदार्थ': 'path/to/class9-science-hindi-ch1.pdf'
      }
    }
  },
  10: {
    Maths: {
      English: {
        'Real Numbers': 'pdf/10th chapter 1.pdf',
        'Polynomials': 'pdf/10th chapter2 maths.pdf',
        'Pair of Linear Equations in Two Variables': 'pdf/10th maths chapter3.pdf',
        'Quadratic Equations': 'pdf/10th maths ch4.pdf',
        'Arithmetic Progressions': 'pdf/10th.maths.ch5.pdf',
        'Triangles': 'pdf/10th maths ch6.pdf',
        'Coordinate Geometry': 'pdf/10th maths ch7.pdf',
        'Introduction to Trigonometry': 'pdf/10th.maths.ch8.pdf',
        'Some Applications of Trigonometry': 'pdf/10th maths ch9.pdf',
        'Circles': 'pdf/10th.maths.ch10.pdf',
        'Areas Related to Circles': 'pdf/10th maths ch11.pdf',
        'Surface Areas and Volumes': 'pdf/10th.maths.ch12.pdf',
        'Statistics': 'pdf/10th.maths.ch13.pdf',
        'Probability': 'pdf/10th.maths.ch14.pdf'

        
      },
      Hindi: {
        'वास्तविक संख्याएँ': 'path/to/class10-maths-hindi-ch1.pdf',
        'बहुपद': 'path/to/class10-maths-hindi-ch2.pdf'
      }
    },
    Science: {
      English: {
        'Chemical Reactions': 'path/to/class10-science-ch1.pdf'
      },
      Hindi: {
        'रासायनिक अभिक्रियाएँ': 'path/to/class10-science-hindi-ch1.pdf'
      }
    }
  }
};

// ======> BAAKI CODE SAME RAHEGA
const raState = {
  class: '',
  subject: '',
  medium: ''
};

const raChapters = {
  9: {
    Maths: {
      English: ['Number Systems', 'Polynomials',
        'Coordinate Geometry',
        'Linear Equations in Two Variables',
        'Introduction to Euclids Geometry',
        'Lines and Angles',
        'Triangles',
        'Quadrilaterals',
        'Circles',
        "Heron's Formula",
        'Surface Areas and Volumes',
        'Statistics'
      ],
      Hindi: ['संख्या पद्धति', 'बहुपद']
    },
    Science: {
      English: ['Matter in Our Surroundings'],
      Hindi: ['हमारे आस-पास के पदार्थ']
    }
  },
  10: {
    Maths: {
      English: ['Real Numbers',
        'Polynomials',


        `Pair of Linear Equations in Two Variables`,

        `Quadratic Equations`,

        `Arithmetic Progressions`,
        `Triangles`,

        `Coordinate Geometry`,

        `Introduction to Trigonometry`,

        `Some Applications of Trigonometry`,

        `Circles`,

        `Areas Related to Circles`,

        `Surface Areas and Volumes`,

        `Statistics`,

        `Probability`
      ],

      Hindi: ['वास्तविक संख्याएँ', 'बहुपद']
    },
    Science: {
      English: ['Chemical Reactions'],
      Hindi: ['रासायनिक अभिक्रियाएँ']
    }
  }
};

function raShow(id) {
  document
    .querySelectorAll('#ra-ncert-root .ra-ncert-section')
    .forEach(s => s.classList.add('ra-ncert-hidden'));
  document.getElementById(id).classList.remove('ra-ncert-hidden');
}

document.querySelectorAll('[data-class]').forEach(el => {
  el.addEventListener('click', () => {
    raState.class = el.dataset.class;
    document.getElementById('ra-ncert-bc-class').innerText = raState.class;
    raShow('ra-ncert-subject');
  });
});

document.querySelectorAll('[data-subject]').forEach(el => {
  el.addEventListener('click', () => {
    raState.subject = el.dataset.subject;
    document.getElementById('ra-ncert-bc-class2').innerText = raState.class;
    document.getElementById('ra-ncert-bc-subject').innerText = raState.subject;
    raShow('ra-ncert-medium');
  });
});

document.querySelectorAll('[data-medium]').forEach(el => {
  el.addEventListener('click', () => {
    raState.medium = el.dataset.medium;
    document.getElementById('ra-ncert-bc-class3').innerText = raState.class;
    document.getElementById('ra-ncert-bc-subject2').innerText = raState.subject;
    document.getElementById('ra-ncert-bc-medium').innerText = raState.medium;
    loadChapters();
    raShow('ra-ncert-chapter');
  });
});

document.querySelectorAll('.ra-ncert-back').forEach(btn => {
  btn.addEventListener('click', () => {
    const map = {
      class: 'ra-ncert-class',
      subject: 'ra-ncert-subject',
      medium: 'ra-ncert-medium',
      chapter: 'ra-ncert-chapter'
    };
    raShow(map[btn.dataset.back]);
  });
});

function loadChapters() {
  const ul = document.getElementById('ra-ncert-chapter-list');
  ul.innerHTML = '';

  const chapters =
    raChapters?.[raState.class]?.[raState.subject]?.[raState.medium] || [];

  if (chapters.length === 0) {
    ul.innerHTML = `<li class="ra-empty">No chapters available</li>`;
    return;
  }

  chapters.forEach(ch => {
    const li = document.createElement('li');
    li.classList.add('ra-chapter-item');

    li.innerHTML = `
      <span class="ra-chapter-name">${ch}</span>
      <div class="ra-btn-group">
        <button class="ra-btn ra-view-btn" onclick="openPdf('${ch}')">View</button>
        <button class="ra-btn ra-download-btn" onclick="downloadPdf('${ch}')">Download</button>
      </div>
    `;

    ul.appendChild(li);
  });
}

// ✅ VIEW PDF - UPDATED
function openPdf(ch) {
  const pdfUrl = pdfLinks?.[raState.class]?.[raState.subject]?.[raState.medium]?.[ch];

  if (!pdfUrl) {
    alert('❌ PDF not available');
    return;
  }

  document.getElementById('ra-ncert-pdf-title').innerText = ch;
  document.getElementById('ra-ncert-pdf-viewer').src = pdfUrl;
  raShow('ra-ncert-pdf');
}

// ✅ DOWNLOAD PDF - UPDATED
function downloadPdf(ch) {
  const pdfUrl = pdfLinks?.[raState.class]?.[raState.subject]?.[raState.medium]?.[ch];

  if (!pdfUrl) {
    alert('❌ PDF not available');
    return;
  }

  const a = document.createElement('a');
  a.href = pdfUrl;
  a.download = `${raState.class}_${raState.subject}_${raState.medium}_${ch}.pdf`;
  a.click();
}

// gellary 
// Gallery Lightbox Functionality
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close-lightbox');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const imageCounter = document.querySelector('.image-counter');

// Horizontal Scroll Functionality
const scrollLeftBtn = document.getElementById('scrollLeft');
const scrollRightBtn = document.getElementById('scrollRight');
const galleryContainer = document.querySelector('.gallery-container');

let currentIndex = 0;
let images = [];

// Collect all image sources
galleryItems.forEach((item, index) => {
  const img = item.querySelector('img');
  images.push(img.src);

  item.addEventListener('click', () => {
    openLightbox(index);
  });
});

// Horizontal Scroll Functions
scrollLeftBtn.addEventListener('click', () => {
  galleryContainer.scrollBy({
    left: -400,
    behavior: 'smooth'
  });
});

scrollRightBtn.addEventListener('click', () => {
  galleryContainer.scrollBy({
    left: 400,
    behavior: 'smooth'
  });
});

// Mouse wheel horizontal scroll
galleryContainer.addEventListener('wheel', (e) => {
  if (e.deltaY !== 0) {
    e.preventDefault();
    galleryContainer.scrollBy({
      left: e.deltaY,
      behavior: 'smooth'
    });
  }
});

// Lightbox Functions
function openLightbox(index) {
  currentIndex = index;
  lightbox.style.display = 'flex';
  updateLightboxImage();
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.style.display = 'none';
  document.body.style.overflow = 'auto';
}

function updateLightboxImage() {
  lightboxImg.src = images[currentIndex];
  imageCounter.textContent = `${currentIndex + 1} / ${images.length}`;
}

function showNext() {
  currentIndex = (currentIndex + 1) % images.length;
  updateLightboxImage();
}

function showPrev() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateLightboxImage();
}

// Event Listeners
closeBtn.addEventListener('click', closeLightbox);
nextBtn.addEventListener('click', showNext);
prevBtn.addEventListener('click', showPrev);

// Close on background click
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
  if (lightbox.style.display === 'flex') {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  }
});

// Touch swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

lightbox.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
});

lightbox.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  if (touchEndX < touchStartX - 50) showNext();
  if (touchEndX > touchStartX + 50) showPrev();
}

// Touch swipe for gallery horizontal scroll
let galleryTouchStartX = 0;
let galleryTouchEndX = 0;

galleryContainer.addEventListener('touchstart', (e) => {
  galleryTouchStartX = e.changedTouches[0].screenX;
});

galleryContainer.addEventListener('touchmove', (e) => {
  galleryTouchEndX = e.changedTouches[0].screenX;
});

galleryContainer.addEventListener('touchend', () => {
  const swipeDistance = galleryTouchStartX - galleryTouchEndX;
  if (Math.abs(swipeDistance) > 50) {
    galleryContainer.scrollBy({
      left: swipeDistance,
      behavior: 'smooth'
    });
  }
});