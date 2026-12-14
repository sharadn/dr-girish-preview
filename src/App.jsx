import { useState } from 'react'
import './App.css'
import doctorPhoto from './assets/dr-girish.jpg'

const appointmentUrl =
  'https://www.sugathiclinic.com/'
const manipalProfileUrl =
  'https://www.manipalhospitals.com/electronicscity/doctors/dr-girish-p-v-medical-gastroenterologist/'

const expertise = [
  {
    title: 'Medical Gastroenterology',
    text: 'Evidence-based evaluation and long-term care for complex digestive disorders.',
    icon: 'stomach',
  },
  {
    title: 'Liver & Hepatology',
    text: 'Care for liver diseases, cirrhosis, portal hypertension and fatty liver.',
    icon: 'liver',
  },
  {
    title: 'Pancreatic & Biliary',
    text: 'Diagnosis and treatment for pancreatic, gallbladder and bile duct disorders.',
    icon: 'pancreas',
  },
  {
    title: 'Inflammatory Bowel Disease',
    text: 'Personalised care for ulcerative colitis, Crohn’s disease and related symptoms.',
    icon: 'ibd',
  },
]

const conditions = [
  'Acidity & GERD',
  'Irritable bowel syndrome',
  'Chronic abdominal pain',
  'Inflammatory bowel disease',
  'Fatty liver disease',
  'Cirrhosis & portal hypertension',
  'Gallbladder & biliary disorders',
  'Pancreatic disorders',
  'GI bleeding',
  'Swallowing difficulties',
]

const procedures = [
  'Upper GI endoscopy',
  'Colonoscopy',
  'Polypectomy & EMR',
  'Endoscopic submucosal dissection',
  'ERCP',
  'Endoscopic ultrasound',
  'EUS-guided biopsy',
  'PEG tube placement',
]

const publications = [
  'Clinical, demographic characteristics and outcome in 65 patients with hepatocellular carcinoma',
  'Oxaliplatin and Capecitabine chemotherapy-induced steatohepatitis with granulomatous inflammation of the liver',
  'A Rare Cause of Acute Liver Failure',
  'Drug-induced liver injury associated with Stevens-Johnson Syndrome / Toxic Epidermal Necrolysis: Patient characterisation, causes and outcome in 36 cases',
  'Renal Biopsy Histopathological Features in Patients with Cirrhosis: Post Mortem Study of 27 Patients',
  'Primary Malignant Melanoma of the Liver: 2 Case Reports',
  'Complete Remission of HCC with Portal Vein Thrombosis on Sorafenib Monotherapy',
]

const fieldExpertise = [
  'Medical Gastroenterology',
  'Gastrointestinal Disorders',
  'Liver Diseases',
  'Pancreatic and Biliary Disorders',
  'Inflammatory Bowel Disease',
  'Acid-peptic Disorders',
  'Functional Gastrointestinal Disorders',
  'Diagnostic and Therapeutic Gastrointestinal Endoscopy',
]

function Icon({ name, size = 24 }) {
  const paths = {
    stomach: (
      <>
        <path d="M7 3c4 0 5 2 5 5v3c0 2 1 3 3 3 2 0 3-1 3-3V8" />
        <path d="M7 3c-2 2-2 5-1 8 1 4 4 6 8 6 4 0 6-3 6-7" />
      </>
    ),
    liver: (
      <>
        <path d="M4 10c4-5 10-5 16-2 2 1 3 3 2 5-1 3-4 5-8 5-5 0-8-2-10-5-1-1-1-2 0-3Z" />
        <path d="M12 7c1 2 1 4 0 6" />
      </>
    ),
    pancreas: (
      <>
        <path d="M5 9c4-3 8-2 11 1 2 2 4 2 5 0" />
        <path d="M6 15c4-3 7-2 10 0 2 1 4 1 5-1" />
      </>
    ),
    ibd: (
      <>
        <path d="M5 5c4 0 4 3 7 3s3-3 7-3" />
        <path d="M5 19c4 0 4-3 7-3s3 3 7 3" />
        <path d="M5 5c-1 4 2 5 2 7s-3 3-2 7M19 5c1 4-2 5-2 7s3 3 2 7" />
      </>
    ),
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    phone: (
      <>
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  }

  return (
    <svg
      aria-hidden="true"
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}

function ProfilePage() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <a className="skip-link" href="#profile-content">
        Skip to profile content
      </a>
      <header className="site-header">
        <div className="topbar">
          <div className="container topbar-inner">
            <p>Specialised gastroenterology care in Jayanagar &amp; Electronic City</p>
            <a href="tel:+919019929234">
              <Icon name="phone" size={16} />
              +91 90199 29234
            </a>
          </div>
        </div>
        <nav className="nav container" aria-label="Profile navigation">
          <a className="brand" href="../" aria-label="Dr. Girish P. V. home">
            <span className="brand-mark">G</span>
            <span>
              <strong>Dr. Girish P. V.</strong>
              <small>Gastroenterologist &amp; Hepatologist</small>
            </span>
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="profile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
            <span />
            <span className="sr-only">Toggle menu</span>
          </button>
          <div id="profile-menu" className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
            <a href="#profile-details" onClick={() => setMenuOpen(false)}>About</a>
            <a href="./" className="active-link" aria-current="page">Profile</a>
            <a href="../#specialities" onClick={() => setMenuOpen(false)}>Specialities</a>
            <a href="#profile-services" onClick={() => setMenuOpen(false)}>Procedures</a>
            <a href="../#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <a className="button button-small" href={appointmentUrl} target="_blank" rel="noreferrer">
              Book appointment
            </a>
          </div>
        </nav>
      </header>

      <main id="profile-content">
        <section className="profile-hero">
          <div className="container profile-hero-grid">
            <div>
              <span className="eyebrow">Professional profile</span>
              <h1>Dr. Girish P. V.</h1>
              <p className="profile-role">Consultant – Medical Gastroenterology</p>
              <p className="profile-lead">
                Gastroenterologist and hepatologist with over 15 years of clinical and
                endoscopic experience, providing evidence-based care for complex digestive,
                liver, pancreatic and biliary disorders.
              </p>
              <div className="profile-actions">
                <a className="button" href={appointmentUrl} target="_blank" rel="noreferrer">
                  <Icon name="calendar" size={20} />
                  Book an appointment
                </a>
                <a className="text-link" href="#profile-details">
                  View full profile
                  <Icon name="arrow" size={18} />
                </a>
              </div>
            </div>
            <div className="profile-portrait">
              <img
                src={doctorPhoto}
                alt="Dr. Girish P. V., gastroenterologist and hepatologist"
                width="400"
                height="560"
              />
            </div>
          </div>
        </section>

        <section className="profile-summary" aria-label="Profile summary">
          <div className="container profile-summary-grid">
            <div><strong>15+</strong><span>Years of experience</span></div>
            <div><strong>MBBS, MD - General Medicine, DM - Gastroenterology</strong><span>Medical qualifications</span></div>
            <div><strong>ESD &amp; EUS</strong><span>Advanced fellowships in Japan</span></div>
            <div><strong>Two locations</strong><span>Sugathi Clinic &amp; Manipal Hospital</span></div>
          </div>
        </section>

        <section className="section profile-details" id="profile-details">
          <div className="container profile-details-grid">
            <article>
              <span className="eyebrow">About the doctor</span>
              <h2>Clinical expertise with a personalised approach</h2>
              <p>
                Dr. Girish P. V. (Dr. Girish P. Veeranna) is a distinguished medical
                gastroenterologist and hepatologist with over 15 years of extensive clinical
                and endoscopic experience. He is currently practising as a Consultant –
                Medical Gastroenterology at Sugathi Clinic, Jayanagar and Manipal Hospital,
                Electronic City, Bengaluru, providing evidence-based care for complex
                gastrointestinal, hepatic, pancreatic and biliary disorders.
              </p>
              <p>
                He completed his MBBS and MD in General Medicine before completing his DM in
                Gastroenterology from St. John’s Medical College, Bengaluru, under the
                mentorship of Prof. Harshad Devarbhavi. He later pursued advanced fellowship
                training in Japan, specialising in Endoscopic Ultrasound (EUS) and Endoscopic
                Submucosal Dissection (ESD).
              </p>
              <p>
                His advanced procedural repertoire includes diagnostic and therapeutic upper
                GI endoscopy, dilatation, haemoclips, variceal ligation, sclerotherapy, glue
                injection, APC, PEG placement, single/double balloon enteroscopy, colonoscopy,
                EMR, ESD, ERCP and diagnostic/interventional EUS. He manages liver failure,
                cirrhosis, portal hypertension, viral hepatitis, fatty liver disease,
                inflammatory bowel disease, GERD and functional bowel disorders.
              </p>
              <p>
                Dr. Girish combines refined procedural skills with a compassionate and
                unhurried consultation style, ensuring detailed diagnostic evaluation, clear
                communication and personalised long-term digestive care.
              </p>
            </article>
            <aside className="profile-credential-card">
              <h3>Educational Qualification</h3>
              <ul>
                <li><strong>MBBS</strong><span>Rajiv Gandhi University of Health Sciences, 2004</span></li>
                <li><strong>MD - General Medicine</strong><span>Jawaharlal Nehru Medical College, Belgaum, 2010</span></li>
                <li><strong>DM - Gastroenterology</strong><span>St. John’s Medical College, 2016</span></li>
                <li><strong>ESD &amp; EUS Fellowship</strong><span>Japan</span></li>
              </ul>
            </aside>
          </div>
        </section>

        <section className="section profile-language">
          <div className="container profile-language-card">
            <div>
              <span className="eyebrow">Languages Spoken</span>
              <h2>Consultations in familiar languages</h2>
            </div>
            <div className="language-list">
              <span>English</span>
              <span>Kannada</span>
              <span>Hindi</span>
            </div>
          </div>
        </section>

        <section className="section profile-expertise">
          <div className="container">
            <div className="section-heading centered">
              <span className="eyebrow">Clinical focus</span>
              <h2>Comprehensive gastroenterology care</h2>
            </div>
            <div className="profile-expertise-grid">
              {expertise.map((item) => (
                <article key={item.title}>
                  <span><Icon name={item.icon} size={28} /></span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section profile-practice" id="profile-services">
          <div className="container profile-practice-grid">
            <div>
              <span className="eyebrow">Current practice</span>
              <h2>Consulting at two Bengaluru locations</h2>
              <p>
                Dr. Girish provides full-spectrum outpatient, inpatient and interventional
                endoscopy services at Sugathi Clinic and Manipal Hospital, Electronic City.
              </p>
              <div className="profile-location-grid">
                <div className="profile-location">
                  <Icon name="location" size={22} />
                  <span>
                    <strong>Sugathi Clinic – Jayanagar</strong>
                    Bengaluru, Karnataka
                  </span>
                </div>
                <a
                  className="profile-location"
                  href={manipalProfileUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name="location" size={22} />
                  <span>
                    <strong>Manipal Hospital – Electronic City</strong>
                    Bengaluru, Karnataka
                  </span>
                </a>
              </div>
            </div>
            <div className="profile-services">
              <h3>Services include</h3>
              {procedures.map((procedure) => (
                <div key={procedure}>
                  <Icon name="check" size={18} />
                  {procedure}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section profile-field-expertise">
          <div className="container">
            <div className="section-heading centered">
              <span className="eyebrow">Field of Expertise</span>
              <h2>Specialised gastroenterology services</h2>
            </div>
            <div className="field-expertise-list">
              {fieldExpertise.map((item) => (
                <div key={item}>
                  <Icon name="check" size={18} />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section profile-publications">
          <div className="container publications-grid">
            <div>
              <span className="eyebrow">Publications &amp; Presentations</span>
              <h2>Research and academic contributions</h2>
              <p>
                Dr. Girish has authored publications and scientific presentations in indexed
                journals and major forums including the Indian Journal of Gastroenterology
                and INASL.
              </p>
            </div>
            <ol className="publication-list">
              {publications.map((publication) => (
                <li key={publication}>{publication}</li>
              ))}
            </ol>
          </div>
        </section>

        <section className="profile-cta">
          <div className="container profile-cta-card">
            <div>
              <span className="eyebrow">Consultation</span>
              <h2>Schedule a consultation</h2>
              <p>Book an appointment with Dr. Girish P. V. through Sugathi Clinic.</p>
            </div>
            <a className="button button-light" href={appointmentUrl} target="_blank" rel="noreferrer">
              <Icon name="calendar" size={20} />
              Book appointment
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <a className="brand brand-light" href="../">
              <span className="brand-mark">G</span>
              <span>
                <strong>Dr. Girish P. V.</strong>
                <small>Gastroenterologist &amp; Hepatologist</small>
              </span>
            </a>
            <p>Comprehensive gastroenterology and hepatology care at Sugathi Clinic and Manipal Hospital.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <a href="../">Home</a>
            <a href="./">Profile</a>
            <a href="../#specialities">Specialities</a>
          </div>
          <div>
            <h3>Consultation</h3>
            <p>Sugathi Clinic<br />Jayanagar, Bengaluru</p>
            <p>Manipal Hospital<br />Electronic City, Bengaluru</p>
            <a href="tel:+919019929234">+91 90199 29234</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© 2026 Dr. Girish P. V. All rights reserved.</p>
          <p>Medical information on this website is not a substitute for professional advice.</p>
        </div>
      </footer>
    </>
  )
}

function App({ route = '/' }) {
  const [menuOpen, setMenuOpen] = useState(false)

  if (
    route === '/profile' ||
    route === '/profile/' ||
    route.endsWith('/profile') ||
    route.endsWith('/profile/')
  ) {
    return <ProfilePage />
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="topbar">
          <div className="container topbar-inner">
            <p>Specialised gastroenterology care in Jayanagar &amp; Electronic City</p>
            <a href="tel:+919019929234">
              <Icon name="phone" size={16} />
              +91 90199 29234
            </a>
          </div>
        </div>
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="Dr. Girish P. V. home">
            <span className="brand-mark">G</span>
            <span>
              <strong>Dr. Girish P. V.</strong>
              <small>Gastroenterologist &amp; Hepatologist</small>
            </span>
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="main-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
            <span />
            <span className="sr-only">Toggle menu</span>
          </button>
          <div id="main-menu" className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="profile/" onClick={() => setMenuOpen(false)}>Profile</a>
            <a href="#specialities" onClick={() => setMenuOpen(false)}>Specialities</a>
            <a href="#procedures" onClick={() => setMenuOpen(false)}>Procedures</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <a className="button button-small" href={appointmentUrl} target="_blank" rel="noreferrer">
              Book appointment
            </a>
          </div>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero" id="home">
          <div className="hero-shape hero-shape-one" />
          <div className="hero-shape hero-shape-two" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Consultant – Medical Gastroenterology</span>
              <h1>Expert digestive care,<br /><em>with a human touch.</em></h1>
              <p className="hero-intro">
                Consult Dr. Girish P. V., a gastroenterologist and hepatologist providing
                evidence-based care for complex digestive, liver, pancreatic and biliary disorders.
              </p>
              <div className="hero-actions">
                <a className="button" href={appointmentUrl} target="_blank" rel="noreferrer">
                  <Icon name="calendar" size={20} />
                  Book an appointment
                </a>
                <a className="text-link" href="#specialities">
                  Explore services
                  <Icon name="arrow" size={18} />
                </a>
              </div>
              <div className="hero-trust">
                <div>
                  <strong>15+</strong>
                  <span>Years of experience</span>
                </div>
                <div>
                  <strong>MBBS, MD - General Medicine, DM - Gastroenterology</strong>
                  <span>Specialist qualifications</span>
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="portrait-frame">
                <div className="hero-photo-wrap">
                  <img
                    className="hero-photo"
                    src={doctorPhoto}
                    alt="Dr. Girish P. V., gastroenterologist and hepatologist"
                    width="490"
                    height="555"
                  />
                </div>
                <div className="availability-card">
                  <span className="pulse" />
                  <div>
                    <strong>Consulting at</strong>
                    <span>Sugathi Clinic &amp; Manipal Hospital</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Practice highlights">
          <div className="container trust-grid">
            <div>
              <span className="trust-icon"><Icon name="shield" /></span>
              <p><strong>Advanced care</strong><span>Evidence-based treatment</span></p>
            </div>
            <div>
              <span className="trust-icon"><Icon name="clock" /></span>
              <p><strong>15+ years</strong><span>Clinical &amp; endoscopic experience</span></p>
            </div>
            <div>
              <span className="trust-icon"><Icon name="location" /></span>
              <p><strong>Two locations</strong><span>Sugathi Clinic &amp; Manipal Hospital</span></p>
            </div>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="container about-grid">
            <div className="section-heading">
              <span className="eyebrow">About Dr. Girish P. V.</span>
              <h2>Clinical precision,<br />compassionate care.</h2>
              <p>
                Dr. Girish P. V. is a distinguished gastroenterologist and hepatologist
                currently practising as a Consultant – Medical Gastroenterology at
                Sugathi Clinic, Jayanagar and Manipal Hospital, Electronic City, Bengaluru.
              </p>
            </div>
            <div className="about-content">
              <p>
                With over 15 years of clinical and endoscopic experience, he provides
                comprehensive care for gastrointestinal, hepatic, pancreatic and biliary
                disorders. His approach combines detailed diagnostic evaluation, clear
                communication and personalised, long-term digestive wellness.
              </p>
              <div className="qualification-card">
                <span>Qualifications</span>
                <strong>MBBS, MD - General Medicine, DM - Gastroenterology</strong>
                <p>ESD &amp; EUS fellowship – Japan</p>
              </div>
              <a className="text-link" href="#procedures">
                View advanced procedures
                <Icon name="arrow" size={18} />
              </a>
            </div>
          </div>
        </section>

        <section className="section specialties" id="specialities">
          <div className="container">
            <div className="section-heading centered">
              <span className="eyebrow">Areas of expertise</span>
              <h2>Specialised care for every digestive concern</h2>
              <p>
                Comprehensive outpatient, inpatient and advanced endoscopy services
                for routine and complex gastroenterology conditions.
              </p>
            </div>
            <div className="expertise-grid">
              {expertise.map((item) => (
                <article className="expertise-card" key={item.title}>
                  <span className="card-icon"><Icon name={item.icon} size={30} /></span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <a href="#contact" aria-label={`Learn more about ${item.title}`}>
                    <Icon name="arrow" size={20} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section conditions">
          <div className="container conditions-grid">
            <div className="conditions-copy">
              <span className="eyebrow">Conditions treated</span>
              <h2>Answers and care for complex symptoms</h2>
              <p>
                From common digestive complaints to advanced liver and pancreatic conditions,
                consultations are focused on identifying the cause and building an appropriate
                treatment plan.
              </p>
              <a className="button button-outline" href={appointmentUrl} target="_blank" rel="noreferrer">
                Request consultation
              </a>
            </div>
            <div className="condition-list">
              {conditions.map((condition) => (
                <div key={condition}>
                  <span><Icon name="check" size={18} /></span>
                  {condition}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section procedures" id="procedures">
          <div className="container">
            <div className="procedure-header">
              <div className="section-heading">
                <span className="eyebrow">Advanced procedures</span>
                <h2>Minimally invasive expertise</h2>
              </div>
              <p>
                Advanced diagnostic and therapeutic endoscopy for accurate assessment,
                minimally invasive treatment and improved patient outcomes.
              </p>
            </div>
            <div className="procedure-grid">
              {procedures.map((procedure, index) => (
                <article key={procedure}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{procedure}</h3>
                  <p>
                    {index < 4
                      ? 'Precise diagnostic and therapeutic assessment using modern endoscopic techniques.'
                      : 'Specialised intervention for complex gastrointestinal and biliary conditions.'}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section care">
          <div className="container care-grid">
            <div className="care-panel">
              <span className="eyebrow">A thoughtful approach</span>
              <h2>Care that starts with listening</h2>
              <p>
                Every consultation focuses on understanding symptoms, reviewing the complete
                clinical picture and explaining the next steps clearly.
              </p>
              <ul>
                <li><Icon name="check" size={18} /> Detailed diagnostic evaluation</li>
                <li><Icon name="check" size={18} /> Clear discussion of treatment options</li>
                <li><Icon name="check" size={18} /> Personalised follow-up and long-term care</li>
              </ul>
            </div>
            <div className="care-quote">
              <span className="quote-mark">“</span>
              <blockquote>
                The goal is not only to treat the condition, but to help every patient
                understand their health and feel confident about the care plan.
              </blockquote>
              <p>— Dr. Girish P. V.</p>
            </div>
          </div>
        </section>

        <section className="cta-section" id="contact">
          <div className="container cta-card">
            <div>
              <span className="eyebrow">Appointments</span>
              <h2>Ready to discuss your digestive health?</h2>
              <p>
                Schedule a consultation with Dr. Girish P. V. through Sugathi Clinic.
                He also practices at Manipal Hospital, Electronic City.
              </p>
            </div>
            <div className="cta-actions">
              <a className="button button-light" href={appointmentUrl} target="_blank" rel="noreferrer">
                <Icon name="calendar" size={20} />
                Book appointment
              </a>
              <a className="button button-ghost" href="tel:+919019929234">
                <Icon name="phone" size={20} />
                +91 90199 29234
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <a className="brand brand-light" href="#home">
              <span className="brand-mark">G</span>
              <span>
                <strong>Dr. Girish P. V.</strong>
                <small>Gastroenterologist &amp; Hepatologist</small>
              </span>
            </a>
            <p>
              Comprehensive gastroenterology and hepatology care at Sugathi Clinic and
              Manipal Hospital, Electronic City.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <a href="#about">About</a>
            <a href="#specialities">Specialities</a>
            <a href="#procedures">Procedures</a>
          </div>
          <div>
            <h3>Consultation</h3>
            <p>Sugathi Clinic<br />Jayanagar, Bengaluru</p>
            <p>Manipal Hospital<br />Electronic City, Bengaluru</p>
            <a href="tel:+919019929234">+91 90199 29234</a>
          </div>
          <div>
            <h3>Appointment</h3>
            <a href={appointmentUrl} target="_blank" rel="noreferrer">Visit Sugathi Clinic</a>
            <a href="#contact">Request a consultation</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© 2026 Dr. Girish P. V. All rights reserved.</p>
          <p>Medical information on this website is not a substitute for professional advice.</p>
        </div>
      </footer>
    </>
  )
}

export default App
