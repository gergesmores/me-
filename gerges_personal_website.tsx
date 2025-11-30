import React, { useState, useEffect } from 'react';
import { Menu, X, Mail, Phone, MapPin, Github, Linkedin, Instagram, Globe, Award, BookOpen, Camera, Code, Palette, Music, Gamepad2, Download, ChevronDown } from 'lucide-react';

const PersonalWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [language, setLanguage] = useState('en');
  const [activeSection, setActiveSection] = useState('home');

  const content = {
    en: {
      nav: {
        home: 'Home',
        about: 'About Me',
        skills: 'Skills',
        portfolio: 'Portfolio',
        photos: 'Photos',
        blog: 'Blog',
        achievements: 'Achievements',
        hobbies: 'Hobbies',
        certificates: 'Certificates',
        contact: 'Contact'
      },
      hero: {
        greeting: "Hi, I'm",
        name: 'Gerges Mores Nashed',
        tagline: 'Young Creator | Tech Enthusiast | Lifelong Learner',
        cta: 'Get to Know Me',
        downloadCV: 'Download CV'
      },
      about: {
        title: 'About Me',
        intro: "Hello! I'm Gerges, a 15-year-old passionate about technology, creativity, and making a positive impact in my community. I believe that age is just a number when it comes to pursuing your dreams and learning new things.",
        description: "I'm constantly exploring new technologies, working on creative projects, and challenging myself to grow both personally and academically. Whether it's coding a new app, capturing moments through photography, or diving into a good book, I'm always eager to learn and share my journey with others.",
        values: "My core values include curiosity, persistence, and kindness. I believe in the power of collaboration and that everyone has something unique to offer to the world."
      },
      skills: {
        title: 'My Skills',
        categories: {
          technical: 'Technical Skills',
          creative: 'Creative Skills',
          soft: 'Personal Skills'
        },
        list: {
          technical: ['Web Development (HTML, CSS, JavaScript)', 'Python Programming', 'Mobile App Development', 'Photo Editing (Photoshop, Lightroom)', 'Video Editing', 'Microsoft Office Suite'],
          creative: ['Digital Art & Design', 'Content Creation', 'Photography', 'Creative Writing', 'UI/UX Design', 'Music Production'],
          soft: ['Problem Solving', 'Team Collaboration', 'Public Speaking', 'Time Management', 'Leadership', 'Adaptability']
        }
      },
      portfolio: {
        title: 'My Portfolio',
        projects: [
          {
            title: 'Community Helper App',
            description: 'A mobile app concept designed to connect volunteers with local community service opportunities.',
            tags: ['App Design', 'UI/UX']
          },
          {
            title: 'School Website Redesign',
            description: 'Led a team project to redesign our school website with a modern, student-friendly interface.',
            tags: ['Web Design', 'Team Project']
          },
          {
            title: 'Photography Portfolio',
            description: 'A collection of my best photographs capturing everyday moments and special events.',
            tags: ['Photography', 'Visual Arts']
          },
          {
            title: 'Personal Blog',
            description: 'A blog where I share my thoughts on technology, education, and teenage life.',
            tags: ['Writing', 'Content Creation']
          }
        ]
      },
      photos: {
        title: 'Photo Gallery',
        subtitle: 'Moments captured through my lens'
      },
      blog: {
        title: 'Blog & Articles',
        posts: [
          {
            title: 'My Journey into Coding',
            date: 'November 2025',
            excerpt: "How I discovered my passion for programming and what I've learned along the way..."
          },
          {
            title: 'Balancing School and Passion Projects',
            date: 'October 2025',
            excerpt: 'Tips and tricks for managing time between academics and personal interests...'
          },
          {
            title: 'Why Every Teen Should Learn to Code',
            date: 'September 2025',
            excerpt: 'Exploring the benefits of coding for young people in the digital age...'
          }
        ]
      },
      achievements: {
        title: 'Achievements',
        list: [
          'First Place - School Science Fair 2024',
          'Youth Leadership Award - Community Center 2025',
          'Top Student in Mathematics - Academic Year 2024/2025',
          'Published Article in School Magazine',
          'Volunteer of the Month - Local Library',
          'Completed 100+ Hours of Community Service'
        ]
      },
      hobbies: {
        title: 'My Hobbies',
        list: [
          { icon: Code, name: 'Coding', description: 'Building apps and websites' },
          { icon: Camera, name: 'Photography', description: 'Capturing life moments' },
          { icon: BookOpen, name: 'Reading', description: 'Sci-fi and tech books' },
          { icon: Music, name: 'Music', description: 'Playing guitar & piano' },
          { icon: Gamepad2, name: 'Gaming', description: 'Strategy and puzzle games' },
          { icon: Palette, name: 'Digital Art', description: 'Creating illustrations' }
        ]
      },
      certificates: {
        title: 'Certificates',
        list: [
          'Web Development Fundamentals - Online Course 2024',
          'Introduction to Python - Coursera 2024',
          'Digital Marketing Basics - Google 2025',
          'Photography Essentials - Adobe 2024',
          'Public Speaking Certificate - School Program 2025'
        ]
      },
      contact: {
        title: 'Get in Touch',
        subtitle: "I'd love to hear from you! Whether you have a question, want to collaborate, or just want to say hi.",
        form: {
          name: 'Your Name',
          email: 'Your Email',
          message: 'Your Message',
          send: 'Send Message'
        },
        info: {
          email: 'gerges.nashed@example.com',
          phone: '+20 123 456 7890',
          location: 'Cairo, Egypt'
        }
      },
      footer: {
        text: '© 2025 Gerges Mores Nashed. All rights reserved.',
        made: 'Made with passion and curiosity'
      }
    },
    ar: {
      nav: {
        home: 'الرئيسية',
        about: 'عني',
        skills: 'مهاراتي',
        portfolio: 'أعمالي',
        photos: 'الصور',
        blog: 'المدونة',
        achievements: 'إنجازاتي',
        hobbies: 'هواياتي',
        certificates: 'الشهادات',
        contact: 'تواصل معي'
      },
      hero: {
        greeting: 'مرحباً، أنا',
        name: 'جرجس موريس ناشد',
        tagline: 'مبدع شاب | متحمس للتكنولوجيا | متعلم مدى الحياة',
        cta: 'تعرف علي',
        downloadCV: 'تحميل السيرة الذاتية'
      },
      about: {
        title: 'عني',
        intro: 'مرحباً! أنا جرجس، شاب في الخامسة عشر من عمري متحمس للتكنولوجيا والإبداع وإحداث تأثير إيجابي في مجتمعي. أؤمن بأن العمر مجرد رقم عندما يتعلق الأمر بتحقيق أحلامك وتعلم أشياء جديدة.',
        description: 'أستكشف باستمرار تقنيات جديدة، وأعمل على مشاريع إبداعية، وأتحدى نفسي للنمو شخصياً وأكاديمياً. سواء كان برمجة تطبيق جديد، أو التقاط اللحظات من خلال التصوير الفوتوغرافي، أو الغوص في كتاب جيد، فأنا دائماً حريص على التعلم ومشاركة رحلتي مع الآخرين.',
        values: 'قيمي الأساسية تشمل الفضول والمثابرة واللطف. أؤمن بقوة التعاون وأن كل شخص لديه شيء فريد يقدمه للعالم.'
      },
      skills: {
        title: 'مهاراتي',
        categories: {
          technical: 'المهارات التقنية',
          creative: 'المهارات الإبداعية',
          soft: 'المهارات الشخصية'
        },
        list: {
          technical: ['تطوير الويب (HTML, CSS, JavaScript)', 'برمجة بايثون', 'تطوير تطبيقات الموبايل', 'تحرير الصور (Photoshop, Lightroom)', 'تحرير الفيديو', 'حزمة Microsoft Office'],
          creative: ['الفن والتصميم الرقمي', 'إنشاء المحتوى', 'التصوير الفوتوغرافي', 'الكتابة الإبداعية', 'تصميم UI/UX', 'إنتاج الموسيقى'],
          soft: ['حل المشكلات', 'العمل الجماعي', 'التحدث أمام الجمهور', 'إدارة الوقت', 'القيادة', 'القدرة على التكيف']
        }
      },
      portfolio: {
        title: 'أعمالي',
        projects: [
          {
            title: 'تطبيق مساعد المجتمع',
            description: 'مفهوم تطبيق موبايل مصمم لربط المتطوعين بفرص خدمة المجتمع المحلي.',
            tags: ['تصميم التطبيقات', 'UI/UX']
          },
          {
            title: 'إعادة تصميم موقع المدرسة',
            description: 'قيادة مشروع فريق لإعادة تصميم موقع مدرستنا بواجهة حديثة ودودة للطلاب.',
            tags: ['تصميم الويب', 'مشروع جماعي']
          },
          {
            title: 'معرض التصوير الفوتوغرافي',
            description: 'مجموعة من أفضل صوري التي تلتقط اللحظات اليومية والمناسبات الخاصة.',
            tags: ['التصوير الفوتوغرافي', 'الفنون البصرية']
          },
          {
            title: 'المدونة الشخصية',
            description: 'مدونة أشارك فيها أفكاري حول التكنولوجيا والتعليم وحياة المراهقين.',
            tags: ['الكتابة', 'إنشاء المحتوى']
          }
        ]
      },
      photos: {
        title: 'معرض الصور',
        subtitle: 'لحظات التقطتها عدستي'
      },
      blog: {
        title: 'المدونة والمقالات',
        posts: [
          {
            title: 'رحلتي إلى البرمجة',
            date: 'نوفمبر ٢٠٢٥',
            excerpt: 'كيف اكتشفت شغفي بالبرمجة وما تعلمته على طول الطريق...'
          },
          {
            title: 'التوازن بين المدرسة والمشاريع الشخصية',
            date: 'أكتوبر ٢٠٢٥',
            excerpt: 'نصائح وحيل لإدارة الوقت بين الأكاديميات والاهتمامات الشخصية...'
          },
          {
            title: 'لماذا يجب على كل مراهق تعلم البرمجة',
            date: 'سبتمبر ٢٠٢٥',
            excerpt: 'استكشاف فوائد البرمجة للشباب في العصر الرقمي...'
          }
        ]
      },
      achievements: {
        title: 'إنجازاتي',
        list: [
          'المركز الأول - معرض العلوم المدرسي ٢٠٢٤',
          'جائزة قيادة الشباب - مركز المجتمع ٢٠٢٥',
          'أفضل طالب في الرياضيات - العام الدراسي ٢٠٢٤/٢٠٢٥',
          'نشر مقال في مجلة المدرسة',
          'متطوع الشهر - المكتبة المحلية',
          'إكمال أكثر من ١٠٠ ساعة من خدمة المجتمع'
        ]
      },
      hobbies: {
        title: 'هواياتي',
        list: [
          { icon: Code, name: 'البرمجة', description: 'بناء التطبيقات والمواقع' },
          { icon: Camera, name: 'التصوير', description: 'التقاط لحظات الحياة' },
          { icon: BookOpen, name: 'القراءة', description: 'كتب الخيال العلمي والتقنية' },
          { icon: Music, name: 'الموسيقى', description: 'عزف الجيتار والبيانو' },
          { icon: Gamepad2, name: 'الألعاب', description: 'ألعاب الاستراتيجية والألغاز' },
          { icon: Palette, name: 'الفن الرقمي', description: 'إنشاء الرسوم التوضيحية' }
        ]
      },
      certificates: {
        title: 'الشهادات',
        list: [
          'أساسيات تطوير الويب - دورة عبر الإنترنت ٢٠٢٤',
          'مقدمة في بايثون - كورسيرا ٢٠٢٤',
          'أساسيات التسويق الرقمي - جوجل ٢٠٢٥',
          'أساسيات التصوير الفوتوغرافي - أدوبي ٢٠٢٤',
          'شهادة التحدث أمام الجمهور - برنامج المدرسة ٢٠٢٥'
        ]
      },
      contact: {
        title: 'تواصل معي',
        subtitle: 'أحب أن أسمع منك! سواء كان لديك سؤال، أو تريد التعاون، أو مجرد قول مرحباً.',
        form: {
          name: 'اسمك',
          email: 'بريدك الإلكتروني',
          message: 'رسالتك',
          send: 'إرسال الرسالة'
        },
        info: {
          email: 'gerges.nashed@example.com',
          phone: '+٢٠ ١٢٣ ٤٥٦ ٧٨٩٠',
          location: 'القاهرة، مصر'
        }
      },
      footer: {
        text: '© ٢٠٢٥ جرجس موريس ناشد. جميع الحقوق محفوظة.',
        made: 'صنع بشغف وفضول'
      }
    }
  };

  const t = content[language];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'portfolio', 'photos', 'blog', 'achievements', 'hobbies', 'certificates', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 ${language === 'ar' ? 'rtl' : 'ltr'}`}>
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {language === 'en' ? 'GM' : 'ج م'}
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-1">
              {Object.entries(t.nav).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => scrollToSection(key)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeSection === key
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>

            {/* Language Toggle & Mobile Menu */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg transition-all"
              >
                <Globe size={16} />
                <span className="text-sm font-medium">{language === 'en' ? 'ع' : 'EN'}</span>
              </button>
              
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 space-y-2">
              {Object.entries(t.nav).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => scrollToSection(key)}
                  className={`block w-full text-left px-4 py-2 rounded-lg ${
                    activeSection === key
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-4xl font-bold shadow-xl">
              GM
            </div>
            <p className="text-lg text-gray-600 mb-2">{t.hero.greeting}</p>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              {t.hero.name}
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8">{t.hero.tagline}</p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => scrollToSection('about')}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-medium hover:shadow-xl transition-all transform hover:scale-105"
              >
                {t.hero.cta}
                <ChevronDown className="inline ml-2" size={20} />
              </button>
              <button className="px-8 py-4 bg-white text-gray-800 rounded-full font-medium hover:shadow-xl transition-all border-2 border-gray-200 flex items-center">
                <Download size={20} className="mr-2" />
                {t.hero.downloadCV}
              </button>
            </div>
          </div>

          {/* Video Section */}
          <div className="mt-16 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold mb-4 text-gray-800">
                {language === 'en' ? 'Welcome Video' : 'فيديو الترحيب'}
              </h3>
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </div>
                  <p className="text-gray-600">
                    {language === 'en' 
                      ? 'Introduction video placeholder - Click to watch!' 
                      : 'مكان فيديو التعريف - انقر للمشاهدة!'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-12 flex justify-center space-x-6">
            <a href="#" className="p-3 bg-white rounded-full shadow-md hover:shadow-xl transition-all hover:scale-110">
              <Github size={24} className="text-gray-700" />
            </a>
            <a href="#" className="p-3 bg-white rounded-full shadow-md hover:shadow-xl transition-all hover:scale-110">
              <Linkedin size={24} className="text-blue-600" />
            </a>
            <a href="#" className="p-3 bg-white rounded-full shadow-md hover:shadow-xl transition-all hover:scale-110">
              <Instagram size={24} className="text-pink-600" />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t.about.title}
          </h2>
          <div className="max-w-4xl mx-auto space-y-6 text-lg text-gray-700 leading-relaxed">
            <p className="text-xl font-medium text-gray-800">{t.about.intro}</p>
            <p>{t.about.description}</p>
            <p>{t.about.values}</p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t.skills.title}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(t.skills.categories).map(([key, category]) => (
              <div key={key} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all">
                <h3 className="text-2xl font-bold mb-6 text-gray-800">{category}</h3>
                <ul className="space-y-3">
                  {t.skills.list[key].map((skill, index) => (
                    <li key={index} className="flex items-start">
                      <span className="inline-block w-2 h-2 mt-2 mr-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></span>
                      <span className="text-gray-700">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t.portfolio.title}
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {t.portfolio.projects.map((project, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all">
                <div className="aspect-video bg-gradient-to-br from-blue-200 to-purple-200 rounded-xl mb-6 flex items-center justify-center">
                  <div className="text-6xl">📱💻🎨📸</div>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800">{project.title}</h3>
                <p className="text-gray-700 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-white rounded-full text-sm text-gray-700 shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photos Section */}
      <section id="photos" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t.photos.title}
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">{t.photos.subtitle}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="aspect-square bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer hover:scale-105 flex items-center justify-center">
                <Camera size={48} className="text-gray-400" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t.blog.title}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {t.blog.posts.map((post, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all cursor-pointer">
                <div className="w-16 h-16 mb-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                  <BookOpen className="text-white" size={32} />
                </div>
                <p className="text-sm text-gray-500 mb-2">{post.date}</p>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{post.title}</h3>
                <p className="text-gray-600">{post.excerpt}</p>
                <button className="mt-4 text-blue-600 font-medium hover:text-purple-600 transition-colors">
                  {language === 'en' ? 'Read More →' : 'اقرأ المزيد ←'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t.achievements.title}
          </h2>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {t.achievements.list.map((achievement, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <Award className="text-yellow-500" size={32} />
                </div>
                <p className="text-gray-700 font-medium">{achievement}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hobbies Section */}
      <section id="hobbies" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t.hobbies.title}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {t.hobbies.list.map((hobby, index) => {
              const Icon = hobby.icon;
              return (
                <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all text-center">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                    <Icon className="text-white" size={40} />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">{hobby.name}</h3>
                  <p className="text-gray-600">{hobby.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t.certificates.title}
          </h2>
          <div className="max-w-4xl mx-auto space-y-4">
            {t.certificates.list.map((certificate, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                    <Award className="text-white" size={24} />
                  </div>
                  <p className="text-gray-700 font-medium">{certificate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t.contact.title}
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Contact Form */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg p-8">
              <form className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">{t.contact.form.name}</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors"
                    placeholder={t.contact.form.name}
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">{t.contact.form.email}</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors"
                    placeholder={t.contact.form.email}
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">{t.contact.form.message}</label>
                  <textarea 
                    rows="5"
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors"
                    placeholder={t.contact.form.message}
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-xl transition-all"
                >
                  {t.contact.form.send}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">Email</h3>
                    <p className="text-gray-600">{t.contact.info.email}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">
                      {language === 'en' ? 'Phone' : 'هاتف'}
                    </h3>
                    <p className="text-gray-600">{t.contact.info.phone}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">
                      {language === 'en' ? 'Location' : 'الموقع'}
                    </h3>
                    <p className="text-gray-600">{t.contact.info.location}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg p-8 text-center">
                <h3 className="font-bold text-gray-800 mb-4 text-xl">
                  {language === 'en' ? 'Connect with me' : 'تواصل معي'}
                </h3>
                <div className="flex justify-center space-x-4">
                  <a href="#" className="p-4 bg-white rounded-full shadow-md hover:shadow-xl transition-all hover:scale-110">
                    <Github size={24} className="text-gray-700" />
                  </a>
                  <a href="#" className="p-4 bg-white rounded-full shadow-md hover:shadow-xl transition-all hover:scale-110">
                    <Linkedin size={24} className="text-blue-600" />
                  </a>
                  <a href="#" className="p-4 bg-white rounded-full shadow-md hover:shadow-xl transition-all hover:scale-110">
                    <Instagram size={24} className="text-pink-600" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            {t.hero.name}
          </div>
          <p className="text-gray-400 mb-6">{t.footer.made}</p>
          <div className="flex justify-center space-x-6 mb-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Github size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Linkedin size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Instagram size={24} />
            </a>
          </div>
          <p className="text-gray-500 text-sm">{t.footer.text}</p>
        </div>
      </footer>
    </div>
  );
};

export default PersonalWebsite;