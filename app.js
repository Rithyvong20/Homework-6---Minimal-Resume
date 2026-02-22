const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');

const app = express();
const PORT = 3000;

// setup handlebars
app.engine('handlebars', engine({
  defaultLayout: 'main',      // use main layout
  extname: '.handlebars',
  partialsDir: ['views/partials/'],
  helpers: {
    // section helper
    section: function(name, options) {
      if (!this._sections) this._sections = {};
      this._sections[name] = options.fn(this);
      return null;
    }
  }
}));

app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public'))); // static files

// resume data (render context)
const resumeData = {
  name: 'Thay Rothrithyvong',
  title: 'Final Year IT Management / Computer Science Student',
  location: 'Phnom Penh, Cambodia',
  email: 'thayrothrithyvong@gmail.com',
  phone: '+855 (0) 99 515 243',
  linkedin: 'linkedin.com/in/rothrithyvong',

  summary:
    'Final year university student. Fast learner, strong communication and leadership. Interested in digital technology and web development.',

  openToWork: true, // used for if/unless

  skills: ['Leadership', 'Communication', 'AWS', 'Java', 'Python', 'Web Development'],

  education: [
    {
      school: 'American University of Phnom Penh (AUPP)',
      program: 'BSc in Information Technology Management / Computer Science (Dual Degree)',
      notes: ['Full Scholarship', 'GPA: 3.98']
    },
    {
      school: 'Carroll College (Global UGRAD Program)',
      program: 'Exchange / Visiting Student',
      notes: ['Built “Visit Cambodia” website project', 'Community service contributions']
    }
  ],

  professional: [
    {
      org: 'E2Stem Education Cambodia',
      role: 'Computational Thinking Facilitator',
      dates: 'DEC 2021 – OCT 2022',
      bullets: [
        'Trained students on Python basics and coding',
        'Led a class of ~20 high school students'
      ]
    }
  ],

  volunteer: [
    {
      org: 'LEARN+ at Rabbit School',
      role: 'Volunteer Teacher',
      dates: '',
      bullets: [
        'Helped kids with intellectual disabilities learn coding',
        'Supported inclusive “Yes, I code” project'
      ]
    },
    {
      org: 'SEA Games 2023 (CAMSOC Game-IT)',
      role: 'Volunteer (Game-IT / Result System)',
      dates: '2023',
      bullets: [
        'Supported volleyball results system',
        'Helped ensure smooth result management'
      ]
    }
  ],

  leadership: [
    {
      org: "U.S. Ambassador's Youth Council (U.S. Embassy Phnom Penh)",
      role: 'Member',
      dates: 'MAR 2024 – APR 2026',
      bullets: ['Community engagement and youth leadership activities']
    }
  ]
};

// home route
app.get('/', (req, res) => {
  res.render('home', {
    pageTitle: 'Home',
    isHomePage: true,
    resume: resumeData
  });
});

// resume route
app.get('/resume', (req, res) => {
  res.render('resume', {
    pageTitle: 'Resume',
    isHomePage: false,
    resume: resumeData,
    hasEducation: resumeData.education.length > 0,
    hasProfessional: resumeData.professional.length > 0,
    hasVolunteer: resumeData.volunteer.length > 0
});
});

// 404
app.use((req, res) => {
  res.status(404).render('home', {
    pageTitle: '404',
    isHomePage: true,
    error404: true,
    resume: resumeData
  });
});

// start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});