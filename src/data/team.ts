/**
 * CENTRAL TEAM DATA — edit this file to update the Team sections.
 *
 * Only the Founder & CEO (Tariq Aziz) is a real person supplied by the company.
 * Every other entry is an EDITABLE PLACEHOLDER (placeholder: true). To publish a real member:
 *   1. set name, designation, bio, linkedin, github
 *   2. drop the portrait into /public/images/team/ and point `photo` at it
 *   3. remove `placeholder: true`
 * Empty linkedin/github values are hidden on the production site.
 */
export type TeamCategory =
  | 'executive'
  | 'lead'
  | 'manager'
  | 'teamlead'
  | 'technical'
  | 'creative'
  | 'general'
  | 'ai'
  | 'web'
  | 'cybersecurity'
  | 'uiux'
  | 'software'


export interface TeamMember {
  id: string
  name: string
  designation: string
  department: string
  bio: string
  photo: string
  linkedin: string
  github: string
  category: TeamCategory
  placeholder?: boolean
}

export const founder: TeamMember = {
  id: 'founder',
  name: 'Tariq Aziz',
  designation: 'Founder & CEO',
  department: 'Executive Leadership',
  bio: 'Tariq Aziz is the Founder and CEO of Fentrix Technologies. He sets the company’s direction and guides its work across AI, software, security and cloud engineering.',
  photo: '/images/team/founder.jpeg',
  // Add the real profile URLs here:
  linkedin: '',
  github: '',
  category: 'executive',
}

export const founderIntro =
  'Tariq leads Fentrix Technologies and oversees strategy, partnerships and technical direction, with a focus on dependable engineering and clear communication.'

const PLACEHOLDER_BIO = 'Placeholder profile. Replace this text with a short professional biography.'

function m(
  id: string, category: TeamCategory, designation: string, department: string, avatar: number,
): TeamMember {
  return {
    id, category, designation, department,
    name: 'Name Placeholder',
    bio: PLACEHOLDER_BIO,
    photo: `/images/team/placeholder-${String(avatar).padStart(2, '0')}.svg`,
    linkedin: '', github: '', placeholder: true,
  }
}

export const teamMembers: TeamMember[] = [
  // A. Executive Leadership
{
  id: 'e1',
  name: 'Abdur Rahman',
  designation: 'Chief Operating Officer (COO)',
  department: 'Executive Leadership',
  bio: 'Responsible for company operations and organizational management.',
  photo: '/images/team/coo.jpeg',
  linkedin: 'https://www.linkedin.com/in/abdur-r-a8aa50351?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  github: '',
  category: 'executive',
  },

  {
    id: 'e2',
    name: 'Samira Qoraishi',
    designation: 'Chief Technology Officer (CTO)',
    department: 'Executive Leadership',
    bio: 'Leads technology strategy, software engineering, AI innovation, technical architecture and engineering excellence.',
    photo: '/images/team/cto.jpeg',
    linkedin: 'https://www.linkedin.com/in/samira-qoraishi-8244552b7?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    github: '',
    category: 'executive',
     
  },

   {
    id: 'e3',
    name: 'Manahil Wajid',
    designation: 'Chief Strategy Officer (CSO)',
    department: 'Executive Leadership',
    bio: 'Develops long-term business strategies, growth initiatives, strategic partnerships and organizational development plans.',
    photo: '/images/team/cso.jpeg',
    linkedin: 'https://www.linkedin.com/in/manahil-wajid-187092369?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    github: '',
    category: 'executive',
   },

  {
    id: 'e4',
    name: 'Faiq Khan',
    designation: 'Chief Information Officer (CIO)',
    department: 'Executive Leadership',
    bio: 'Oversees internal information systems, enterprise technology, IT infrastructure and information management.',
    photo: '/images/team/cio.jpeg',
    linkedin: '',
    github: '',
    category: 'executive',
   },


  // {
  //   id: 'e5',
  //   name: 'Name Placeholder',
  //   designation: 'Chief Marketing Officer (CMO)',
  //   department: 'Executive Leadership',
  //   bio: 'Leads marketing strategy, brand positioning, corporate communications, digital marketing and market growth initiatives at FenTrix Technologies.',
  //   photo: '/images/team/cmo.jpeg',
  //   linkedin: '',
  //   github: '',
  //   category: 'executive',
  //   placeholder: true,
  // },



  // B. Department Leads
  // 01 — Head of AI & Machine Learning
  {
    id: 'l1',
    name: 'Huziafa Naveed',
    designation: 'Head of AI & Machine Learning',
    department: 'AI & Machine Learning',
    bio: 'Leads artificial intelligence and machine learning initiatives, including AI model development, intelligent automation, generative AI research and machine learning solutions.',
    photo: '/images/team/head-ai.jpeg',
    linkedin: '',
    github: '',
    category: 'lead',
   },

  // 02 — Head of Software Engineering
  // {
  //   id: 'l2',
  //   name: 'Name Placeholder',
  //   designation: 'Head of Software Engineering',
  //   department: 'Software Engineering',
  //   bio: 'Oversees software engineering strategy, application architecture, development standards, engineering teams and the delivery of reliable software solutions.',
  //   photo: '/images/team/head-software.jpeg',
  //   linkedin: '',
  //   github: '',
  //   category: 'lead',
  //   placeholder: true,
  // },

  // 03 — Head of Data Science & Analytics
  // {
  //   id: 'l3',
  //   name: 'Name Placeholder',
  //   designation: 'Head of Data Science & Analytics',
  //   department: 'Data Science & Analytics',
  //   bio: 'Leads data science initiatives, advanced analytics, predictive modeling, data-driven research and the development of intelligent data solutions.',
  //   photo: '/images/team/head-data-science.jpeg',
  //   linkedin: '',
  //   github: '',
  //   category: 'lead',
  //   placeholder: true,
  // },

  // 04 — Head of Cybersecurity
  {
    id: 'l4',
    name: 'Name Placeholder',
    designation: 'Head of Cybersecurity',
    department: 'Cybersecurity',
    bio: 'Oversees cybersecurity strategy, security assessments, risk management, secure systems and the protection of organizational technology assets.',
    photo: '/images/team/head-cybersecurity.jpeg',
    linkedin: '',
    github: '',
    category: 'lead',
   },

  // 05 — Head of Cloud & DevOps
  // {
  //   id: 'l5',
  //   name: 'Name Placeholder',
  //   designation: 'Head of Cloud & DevOps',
  //   department: 'Cloud & DevOps',
  //   bio: 'Leads cloud infrastructure, deployment automation, CI/CD pipelines, system reliability, infrastructure management and DevOps practices.',
  //   photo: '/images/team/head-cloud-devops.jpeg',
  //   linkedin: '',
  //   github: '',
  //   category: 'lead',
  //   placeholder: true,
  // },


  // 06 — Head of Web Development
  {
    id: 'l6',
    name: 'Ahsaan Ali',
    designation: 'Head of Web Development',
    department: 'Web Development',
    bio: 'Leads web development strategy, frontend and backend engineering, full-stack application development, web architecture, performance optimization and the delivery of scalable, responsive web solutions.',
    photo: '/images/team/head-web-development.jpeg',
    linkedin: '',
    github: '',
    category: 'lead',
  },



  // 07 — Head of UI/UX Design
  {
    id: 'l7',
    name: 'Jannah Affan',
    designation: 'Head of UI/UX Design',
    department: 'UI/UX Design',
    bio: 'Leads user interface and user experience design, design systems, user research, wireframing, prototyping and the development of intuitive, accessible and visually engaging digital experiences.',
    photo: '/images/team/head-uiux.jpeg',
    linkedin: '',
    github: '',
    category: 'lead',
   },





  // m('l1', 'lead', 'Head of AI & Machine Learning', 'AI & Machine Learning', 3),
  // m('l2', 'lead', 'Head of Software Engineering', 'Software Engineering', 4),
  // m('l3', 'lead', 'Head of Cybersecurity', 'Cybersecurity', 5),
  // m('l4', 'lead', 'Head of Data Science', 'Data Science', 6),
  // m('l5', 'lead', 'Head of UI/UX Design', 'UI/UX Design', 7),
  // m('l6', 'lead', 'Head of Cloud & DevOps', 'Cloud & DevOps', 8),




  // C. Team Managers

  // 01 — Software Engineering Manager
  // {
  //   id: 'm1',
  //   name: 'Name Placeholder',
  //   designation: 'Software Engineering Manager',
  //   department: 'Software Engineering',
  //   bio: 'Manages software engineering teams, development workflows, project delivery, resource allocation and collaboration across software development initiatives.',
  //   photo: '/images/team/manager-software.jpeg',
  //   linkedin: '',
  //   github: '',
  //   category: 'manager',
  //   placeholder: true,
  // },

  // 02 — AI & Machine Learning Manager
  {
    id: 'm2',
    name: 'Haseeb saleem',
    designation: 'AI & Machine Learning Manager',
    department: 'AI & Machine Learning',
    bio: 'Coordinates AI and machine learning teams, manages project execution, oversees research workflows and supports the delivery of intelligent technology solutions.',
    photo: '/images/team/manager-ai.jpeg',
    linkedin: '',
    github: '',
    category: 'manager',
   },

  // 03 — Data Science Manager
  // {
  //   id: 'm3',
  //   name: 'Name Placeholder',
  //   designation: 'Data Science Manager',
  //   department: 'Data Science & Analytics',
  //   bio: 'Manages data science projects, coordinates analytics teams, oversees research activities and ensures effective delivery of data-driven solutions.',
  //   photo: '/images/team/manager-data-science.jpeg',
  //   linkedin: '',
  //   github: '',
  //   category: 'manager',
  //   placeholder: true,
  // },

  // 04 — Cybersecurity Manager
  {
    id: 'm4',
    name: 'Muhammad Ubaid',
    designation: 'Cybersecurity Manager',
    department: 'Cybersecurity',
    bio: 'Coordinates cybersecurity operations, manages security projects, oversees risk assessments and supports the implementation of security practices.',
    photo: '/images/team/manager-cybersecurity.jpeg',
    linkedin: '',
    github: '',
    category: 'manager',
   },


   // 03 — Web Development Manager
  // {
  //   id: 'm7',
  //   name: 'Name Placeholder',
  //   designation: 'Web Development Manager',
  //   department: 'Web Development',
  //   bio: 'Coordinates web development teams, manages application development projects, monitors delivery schedules and supports frontend and backend engineering collaboration.',
  //   photo: '/images/team/manager-web-development.jpeg',
  //   linkedin: '',
  //   github: '',
  //   category: 'manager',
  //  },


  // 05 — Cloud & DevOps Manager
  // {
  //   id: 'm5',
  //   name: 'Name Placeholder',
  //   designation: 'Cloud & DevOps Manager',
  //   department: 'Cloud & DevOps',
  //   bio: 'Manages cloud and DevOps teams, coordinates deployment workflows, oversees infrastructure projects and supports system reliability.',
  //   photo: '/images/team/manager-cloud-devops.jpeg',
  //   linkedin: '',
  //   github: '',
  //   category: 'manager',
  //   placeholder: true,
  // },

  // 06 — UI/UX Design Manager
  // {
  //   id: 'm6',
  //   name: 'Name Placeholder',
  //   designation: 'UI/UX Design Manager',
  //   department: 'UI/UX Design',
  //   bio: 'Manages design teams, coordinates user experience projects, oversees design systems and ensures consistency across digital products.',
  //   photo: '/images/team/manager-uiux.jpeg',
  //   linkedin: '',
  //   github: '',
  //   category: 'manager',
  //  },

 









  // C. Technical Team
  m('t1', 'technical', 'Frontend Developer', 'Frontend Development', 9),
  m('t2', 'technical', 'Backend Developer', 'Backend Development', 10),
  m('t3', 'technical', 'Full-Stack Developer', 'Full-Stack Development', 11),
  m('t4', 'technical', 'Machine Learning Engineer', 'AI & Machine Learning', 12),
  m('t5', 'technical', 'Security Engineer', 'Cybersecurity', 1),
  m('t6', 'technical', 'DevOps Engineer', 'Cloud & DevOps', 2),
  // D. Creative Team
  m('c1', 'creative', 'UI/UX Designer', 'UI/UX Design', 3),
  m('c2', 'creative', 'Graphic Designer', 'Graphic Design', 4),
  m('c3', 'creative', 'Motion Designer', 'Graphic Design', 5),
  // E. General Members
  m('g1', 'general', 'Team Member', 'General', 6),
  m('g2', 'general', 'Team Member', 'General', 7),
  m('g3', 'general', 'Team Member', 'General', 8),


    // F. AI Team Members
{
  id: 'a1',
  name: 'Saifa Mehraj',
  designation: 'Team Member',
  department: 'Artificial Intelligence',
  bio: 'A member of the AI team at Fentrix Technologies, contributing to artificial intelligence, machine learning and intelligent technology solutions.',
  photo: '/images/team/ai-member1.jpeg',
  linkedin: 'PASTE_LINKEDIN_URL_HERE',
  github: '',
  category: 'ai',
}, 
 {
  id: 'a2',
  name: 'Huzaima Amjad',
  designation: 'Team Member',
  department: 'Artificial Intelligence',
  bio: 'A member of the AI team at Fentrix Technologies, contributing to artificial intelligence, machine learning and intelligent technology solutions.',
  photo: '/images/team/ai-member2.jpeg',
  linkedin: 'PASTE_LINKEDIN_URL_HERE',
  github: '',
  category: 'ai',
},
//  m('a3', 'ai', 'NLP Engineer', 'Natural Language Processing', 11),

  // G. Web Development Members
  {
  id: 'w1',
  name: 'Shamain Safder',
  designation: 'Full-Stack Developer',
  department: 'Web Development',
  bio: 'Shamain Safder is a member of the Web Development team at Fentrix Technologies, contributing to frontend development and modern web experiences.',
  photo: '/images/team/shamain-safder.jpeg',
  linkedin: 'PASTE_SHAMAIN_LINKEDIN_URL_HERE',
  github: '',
  category: 'web',
},
 
   {
  id: 'w2',
  name: 'Irshad Hussain',
  designation: 'App Developer',
  department: 'Web Development',
  bio: 'Irshad Hussain is a member of the Web Development team at Fentrix Technologies, contributing to frontend development and modern web experiences.',
  photo: '/images/team/w-developer2.jpeg',
  linkedin: 'PASTE_SHAMAIN_LINKEDIN_URL_HERE',
  github: '',
  category: 'web',
},
  {
  id: 'w3',
  name: 'Shahroz Ali',
  designation: 'Front End Developer',
  department: 'Web Development',
  bio: 'Irshad Hussain is a member of the Web Development team at Fentrix Technologies, contributing to frontend development and modern web experiences.',
  photo: '/images/team/w-developer3.jpeg',
  linkedin: 'PASTE_SHAMAIN_LINKEDIN_URL_HERE',
  github: '',
  category: 'web',
},


  // H. Cybersecurity Members
{
  id: 'cy1',
  name: 'Muhammad Sohaib ',
  designation: 'Team Member',
  department: 'Cybersecurity',
  bio: 'A member of the Cybersecurity team at Fentrix Technologies, contributing to security assessments, vulnerability analysis and secure technology solutions.',
  photo: '/images/team/cybersecurity-member1.jpeg',
  linkedin: 'PASTE_LINKEDIN_URL_HERE',
  github: '',
  category: 'cybersecurity',
},  
  {
  id: 'cy2',
  name: 'Saud Hanif ',
  designation: 'Team Member',
  department: 'Cybersecurity',
  bio: 'A member of the Cybersecurity team at Fentrix Technologies, contributing to security assessments, vulnerability analysis and secure technology solutions.',
  photo: '/images/team/cybersecurity-member2.jpeg',
  linkedin: 'PASTE_LINKEDIN_URL_HERE',
  github: '',
  category: 'cybersecurity',
},  
  // m('cy3', 'cybersecurity', 'Security Analyst', 'Cybersecurity', 5),

  // I. UI/UX Members
  {
  id: 'u1',
  name: 'Ali Ahmed',
  designation: 'UI/UX Designer',
  department: 'UI/UX Design',
  bio: 'A member of the UI/UX Design team at Fentrix Technologies, contributing to user research, wireframing, prototyping and creating intuitive digital experiences.',
  photo: '/images/team/uiux-member.jpeg',
  linkedin: 'PASTE_LINKEDIN_URL_HERE',
  github: '',
  category: 'uiux',
},
  // m('u2', 'uiux', 'Product Designer', 'UI/UX Design', 7),
  // m('u3', 'uiux', 'UX Researcher', 'UI/UX Design', 8),

  // // J. Software Engineering Members
  // m('s1', 'software', 'Software Engineer', 'Software Engineering', 9),
  // m('s2', 'software', 'QA Engineer', 'Software Engineering', 10),
  // m('s3', 'software', 'Application Developer', 'Software Engineering', 11),



]

export const categoryLabels: Record<TeamCategory, string> = {
  executive: 'Executive Leadership',
  lead: 'Department Leads',
  manager: 'Team Managers',
  teamlead: 'Team Leads',
  technical: 'Technical Team',
  creative: 'Creative Team',
  general: 'General Members',
  ai: 'AI Team Members',
  web: 'Web Development Members',
  cybersecurity: 'Cybersecurity Members',
  uiux: 'UI/UX Members',
  software: 'Software Engineering Members',
}