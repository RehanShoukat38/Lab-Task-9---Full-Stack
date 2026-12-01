const profiles = [
  {
    id: 1,
    name: 'Ali Raza',
    role: 'Front-End Developer',
    level: 80,
    isAvailable: true,
    skills: ['React', 'CSS', 'JavaScript'],
    email: 'ali@example.com',
    note: 'Mentor of the month', // shown through the children prop
  },
  {
    id: 2,
    name: 'Sara Khan',
    role: 'Back-End Developer',
    level: 65,
    isAvailable: false,
    skills: ['Node.js', 'Express', 'MongoDB', 'REST'],
    email: 'sara@example.com',
  },
  {
    id: 3,
    name: 'Usman Tariq',
    role: 'Full-Stack Developer',
    level: 90,
    isAvailable: true,
    skills: ['React', 'Node.js', 'SQL', 'Git'],
    email: 'usman@example.com',
  },
  {
    id: 4,
    name: 'Hina Malik',
    role: 'UI/UX Designer',
    level: 72,
    isAvailable: true,
    skills: ['Figma', 'CSS', 'Accessibility'],
    email: 'hina@example.com',
  },
  {
    // No "skills" and no "isAvailable" field: proves both default values work
    id: 5,
    name: 'Bilal Ahmed',
    role: 'Junior Developer',
    level: 35,
    email: 'bilal@example.com',
  },
  {
    id: 6,
    name: 'Ayesha Noor',
    role: 'DevOps Engineer',
    level: 58,
    isAvailable: false,
    skills: ['Docker', 'Linux', 'CI/CD'],
    email: 'ayesha@example.com',
  },
]

export default profiles
