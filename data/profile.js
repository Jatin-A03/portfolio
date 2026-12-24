/**
 * Central profile configuration.
 * Update your personal details, links, education, and resume path here.
 */
export const profile = {
  name: 'Jatin Kumar Agrawal',
  shortName: 'Jatin Agrawal',
  monogram: 'JA',
  role: 'Computer Science Undergraduate | Aspiring Software Engineer',
  institution: 'National Institute of Technology Warangal',
  location: 'Warangal, India',
  tagline:
    'Building practical full-stack web applications and strengthening algorithmic problem-solving through competitive programming.',
  about: [
    "I'm a B.Tech Computer Science and Engineering undergraduate at the National Institute of Technology Warangal (2025–2029). I enjoy turning real-world problems into clean, maintainable web applications while building a strong foundation in data structures, algorithms, and software engineering fundamentals.",
    "Outside coursework, I practice competitive programming regularly on LeetCode and Codeforces, participate in college coding contests, and focus on writing code that is readable, reliable, and easy to extend."
  ],
  availability: 'Open to software engineering internships',
  email: 'jatin0305a@gmail.com',

  /**
   * Drop your resume PDF in assets/documents/resume.pdf and update this path to:
   * './assets/documents/resume.pdf'
   * Leave empty ('') while no resume file is uploaded so the button shows a friendly notice.
   */
  resumeUrl: './assets/documents/resume.pdf',

  social: {
    github: 'https://github.com/Jatin-A03',
    // Paste your real LinkedIn profile URL here when ready (e.g. 'https://www.linkedin.com/in/your-handle/').
    linkedin: '',
    leetcode: 'https://leetcode.com/u/A_Jatin/',
    codeforces: 'https://codeforces.com/profile/A_Jatin',
  },

  /**
   * Existing Web3Forms configuration preserved from the original contact form.
   */
  contactForm: {
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: '05a1e4fd-fd1b-4615-bb25-1a87346b8684',
    subject: 'New message from Portfolio Contact Form',
  },

  education: [
    {
      period: '2025 – 2029',
      institution: 'National Institute of Technology Warangal',
      degree: 'B.Tech in Computer Science and Engineering',
      detail: 'Currently pursuing undergraduate studies with a focus on software engineering, DSA, and full-stack development.',
      current: true,
    },
    {
      period: '2025',
      institution: 'Shiv Jyoti Senior Secondary School, Kota',
      degree: 'Class XII (Senior Secondary)',
      detail: 'Score: 88%',
      current: false,
    },
    {
      period: '2023',
      institution: 'Delhi Public School, Dharan, Nepal',
      degree: 'Class X (Secondary)',
      detail: 'Score: 90.6%',
      current: false,
    },
  ],
};
