// In-memory mock database for local development without Supabase
const mockData = {
  hero: {
    id: 'mock-hero-id',
    name: 'Befikir Shimelis',
    subtitle: 'Software Engineering Student, AASTU.',
    gpa: '3.9 GPA',
    photo_url: 'assets/your-photo.jpg',
    typing_phrases: ['I build digital experiences.', 'I love solving problems.', 'I write clean code.']
  },
  skills: [
    { id: 's1', name: 'JavaScript', icon_url: 'assets/icons/javascript.svg', category: 'tech', display_order: 1 },
    { id: 's2', name: 'Python', icon_url: 'assets/icons/python.svg', category: 'tech', display_order: 2 },
    { id: 's3', name: 'React', icon_url: 'assets/icons/react.svg', category: 'tech', display_order: 3 },
    { id: 's4', name: 'Node.js', icon_url: 'assets/icons/nodejs.svg', category: 'tech', display_order: 4 },
    { id: 's5', name: 'Firebase', icon_url: 'assets/icons/firebase.svg', category: 'tech', display_order: 5 },
    { id: 's6', name: 'C++', icon_url: 'assets/icons/cplusplus.svg', category: 'tech', display_order: 6 },
    { id: 's7', name: 'Bash', icon_url: 'assets/icons/bash.svg', category: 'tech', display_order: 7 },
    { id: 's8', name: 'Linux', icon_url: 'assets/icons/linux.svg', category: 'tech', display_order: 8 }
  ],
  projects: [
    { id: 'p1', title: 'Archive', description: 'Community-powered library of books and past exams for students.', image_url: 'assets/project1.jpg', live_url: 'https://aastu-archive.web.app', github_url: 'https://github.com/squidward404', display_order: 1, is_active: true },
    { id: 'p2', title: 'AASTU-SOCIAL', description: 'An in-campus social media website (Version 2 is under development).', image_url: 'assets/project2.jpg', live_url: 'https://aastu-social.web.app', github_url: 'https://github.com/squidward404', display_order: 2, is_active: true },
    { id: 'p3', title: 'WIFI-Crasher', description: 'WiFi security testing suite written in Python. Built for ethical hacking learning.', image_url: 'assets/project3.jpg', live_url: null, github_url: 'https://github.com/squidward404/wifi-crasher', display_order: 3, is_active: true }
  ],
  timeline_items: [
    { id: 't1', project_id: 'p1', title: 'Archive — MVP Launch', description: 'Designed the base UI and released core upload/search flow for books and past exams.', display_order: 1 },
    { id: 't2', project_id: 'p1', title: 'Archive — Community Contributions', description: 'Added contribution paths so students can submit and discover useful academic resources.', display_order: 2 },
    { id: 't3', project_id: 'p2', title: 'AASTU-SOCIAL — Initial Version', description: 'Built the first on-campus social feed and profile interactions for students.', display_order: 3 },
    { id: 't4', project_id: 'p2', title: 'AASTU-SOCIAL — Version 2 Planning', description: 'Prepared architecture and improvements for the upcoming iteration now in development.', display_order: 4 },
    { id: 't5', project_id: 'p3', title: 'WIFI-Crasher — Security Toolkit', description: 'Implemented practical Python workflows to learn and demonstrate ethical testing concepts.', display_order: 5 },
    { id: 't6', project_id: 'p3', title: 'WIFI-Crasher — Learning Focus', description: 'Refined the project to emphasize safe experimentation and security education.', display_order: 6 }
  ],
  timeline_impacts: [
    { id: 'i1', project_id: 'p1', title: 'Archive Impact Snapshot', summary: 'A resource hub helping students quickly find books and past exams.', metrics: ['Fast search experience', 'Community submissions', 'Accessible from any device'], next_steps: ['Add smarter resource filtering by semester and course.', 'Introduce trusted uploader reputation and moderation tools.', 'Improve analytics for most useful resources.'] },
    { id: 'i2', project_id: 'p2', title: 'AASTU-SOCIAL Impact Snapshot', summary: 'An in-campus social platform connecting students.', metrics: ['Student profiles', 'Social feed', 'Real-time interactions'], next_steps: ['Rebuild with improved architecture for Version 2.', 'Add event and group features.', 'Enhance moderation and reporting tools.'] },
    { id: 'i3', project_id: 'p3', title: 'WIFI-Crasher Impact Snapshot', summary: 'A Python toolkit for learning ethical WiFi security testing.', metrics: ['Educational focus', 'Python automation', 'Security awareness'], next_steps: ['Expand with more network scanning features.', 'Add detailed reporting and logging.', 'Create interactive learning guides.'] }
  ],
  hobbies: [
    { id: 'h1', title: 'Drawing', description: 'If I am not working, I love to draw.', image_url: 'assets/drawing1.jpg', display_order: 1 },
    { id: 'h2', title: 'Football', description: 'I enjoy playing football in my free time.', image_url: 'assets/drawing2.jpg', display_order: 2 },
    { id: 'h3', title: 'Hiking', description: 'I love exploring nature and going on hiking trips.', image_url: 'assets/drawing3.jpg', display_order: 3 }
  ],
  social_links: [
    { id: 'sl1', platform: 'GitHub', url: 'https://github.com/squidward404', display_order: 1, is_active: true },
    { id: 'sl2', platform: 'Telegram', url: 'https://t.me/A_t_o_m_ic', display_order: 2, is_active: true },
    { id: 'sl3', platform: 'Gmail', url: 'mailto:befikirshimelis20@gmail.com', display_order: 3, is_active: true }
  ],
  music: {
    id: 'm1', title: 'Für Elise', artist: 'Beethoven', audio_url: 'assets/music.mp3', is_playing: false
  },
  site_settings: {
    id: 'st1', recruiter_mode: false, resume_url: 'assets/resume.pdf', theme_color: '#7317cf', spotify_color: '#1db954'
  }
};

function generateId() {
  return 'mock-' + Math.random().toString(36).substr(2, 9);
}

// Simulated Supabase client using mock data
const mockSupabase = {
  from: (table) => ({
    select: (columns = '*') => {
      let data = mockData[table] || [];
      if (!Array.isArray(data)) data = [data];
      return {
        eq: (col, val) => {
          const filtered = data.filter(item => item[col] === val);
          return {
            single: () => Promise.resolve({ data: filtered[0] || null, error: null }),
            order: () => Promise.resolve({ data: filtered, error: null })
          };
        },
        single: () => Promise.resolve({ data: data[0] || null, error: null }),
        order: (col, { ascending = true } = {}) => {
          const sorted = [...data].sort((a, b) => {
            if (ascending) return (a[col] || 0) - (b[col] || 0);
            return (b[col] || 0) - (a[col] || 0);
          });
          return Promise.resolve({ data: sorted, error: null });
        }
      };
    },
    insert: (items) => {
      const table = mockData._currentTable;
      items.forEach(item => {
        item.id = generateId();
        if (Array.isArray(mockData[table])) {
          mockData[table].push(item);
        } else {
          mockData[table] = item;
        }
      });
      return {
        select: () => ({
          single: () => Promise.resolve({ data: items[0], error: null })
        })
      };
    },
    update: (updates) => {
      const table = mockData._currentTable;
      return {
        eq: (col, val) => {
          const items = Array.isArray(mockData[table]) ? mockData[table] : [mockData[table]];
          const item = items.find(i => i[col] === val);
          if (item) Object.assign(item, updates);
          return {
            select: () => ({
              single: () => Promise.resolve({ data: item || null, error: null })
            })
          };
        }
      };
    },
    delete: () => ({
      eq: (col, val) => {
        const table = mockData._currentTable;
        if (Array.isArray(mockData[table])) {
          mockData[table] = mockData[table].filter(i => i[col] !== val);
        }
        return Promise.resolve({ data: null, error: null });
      }
    })
  })
};

// Wrap to track current table
const wrappedSupabase = {
  from: (table) => {
    mockData._currentTable = table;
    return mockSupabase.from(table);
  }
};

module.exports = { mockData, mockSupabase: wrappedSupabase };
