export function downloadCV(): void {
  const cvContent = [
    'MANIKANDAPRABHU N',
    'AI Graphic Designer | UI/UX Designer | AI Video Editor',
    '',
    'CONTACT',
    'Email: manikandan.uiux@gmail.com',
    'Phone / WhatsApp: +91 93455 10110',
    'Behance: https://www.behance.net/manikanuiux',
    'LinkedIn: https://www.linkedin.com/in/manikandan-n-917925400',
    'Instagram: https://www.instagram.com/san_creatives_official/',
    '',
    'EXPERIENCE',
    '1. AI Graphic Designer — LeadSense Media India Pvt. Ltd. (September 2026 - Present)',
    '   - Creating AI-powered visual creatives for digital marketing campaigns.',
    '   - Generating innovative concepts using AI image and video tools.',
    '   - Designing promotional creatives, social media posts, and branding materials.',
    '   - Integrating AI tools into creative workflows to improve design efficiency.',
    '   - Combining traditional graphic design skills with AI-generated visuals.',
    '',
    '2. UI/UX & Graphic Designer — DLK Technologies Pvt. Ltd. (May 2024 - August 2026 | 2 Years 4 Months)',
    '   - Designed creative graphics for digital and print platforms.',
    '   - Created social media posts, marketing creatives, and promotional designs.',
    '   - Worked on branding, layout design, and visual communication.',
    '   - Translated business requirements into attractive visual concepts.',
    '',
    'SKILLS & TOOLS',
    'Design Suite: Adobe Illustrator, Adobe Photoshop, Adobe XD, Adobe Premiere Pro, Adobe After Effects, Figma, Canva, CapCut, AI Tools',
    'AI Stack: ChatGPT, Claude, Gemini, Grok AI, Canva AI, Magnific AI',
    'Soft Skills: Creative Thinking, Problem-Solving, Teamwork & Collaboration, Adaptability, AI Video Editing, Communication, Attention to Detail, Time Management',
  ].join('\n');

  const blob = new Blob([cvContent], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Manikandaprabhu_N_CV.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
