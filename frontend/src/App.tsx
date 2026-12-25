import type { ReactNode } from 'react'
import Clinic from './demos/Clinic'
import Contact from './Contact'
import Court from './demos/Court'
import Konek from './demos/Konek'
import Plant from './demos/Plant'
import { others, services, socials } from './content'

const base = import.meta.env.BASE_URL

function Facts({ items }: { items: [string, ReactNode][] }) {
  return <dl className="facts">{items.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <div className="wrap">
          <a className="name" href="#top">Lester Royales</a>
          <nav aria-label="Main"><a href="#work">Work</a><a href="#services">Services</a><a href="#about">About</a><a className="btn mango" href="#contact">Message me</a></nav>
        </div>
      </header>

      <main id="main">
        <section id="top" className="hero">
          <div className="wrap">
            <div className="intro">
              <h1>I build software that gets everyday work done.</h1>
              <p className="lead">I'm Lester, a software developer in Cebu. I make booking systems, websites, apps and alerts for clinics, farms and shops.</p>
              <p className="go"><a className="btn mango" href="#contact">Message me</a><a className="plain" href="#work">See my work</a></p>
            </div>
            <div className="stage"><Plant /></div>
          </div>
        </section>
        <div className="stripes" aria-hidden="true" />

        <section id="plant" className="story wrap">
          <h2>Smart Plant Care</h2>
          <div>
            <p className="lead">Farmers can't always see when soil is drying out. This Android app reads sensors in the field and lets them run the pump from their phone.</p>
            <Facts items={[
              ['I built', 'The Android app and the sensor and pump controller code'],
              ['It does', 'Live soil, climate and tank readings, watering schedules and phone reminders'],
              ['Made with', 'Kotlin, C++, Firebase'],
            ]} />
            <p className="note">In the demo above, the readings are samples and the text alert is a simulated concept. The app currently uses phone notifications.</p>
          </div>
        </section>

        <section id="clinic" className="mango-field">
          <div className="wrap">
            <div className="story">
              <h2>Dental Clinic App</h2>
              <div>
                <p className="lead">An app that keeps a clinic's patient records, appointments and QR codes together, even without internet. Try the demo to see how booking and text reminders could work with it.</p>
                <Facts items={[
                  ['I built', 'Patient records, appointments, QR codes and storage that works offline'],
                  ['Made with', 'Flutter, Node.js, Express, PostgreSQL'],
                ]} />
              </div>
            </div>
            <Clinic />
            <p className="note">Sample clinic and patients. The text reminder and patient booking are a simulated concept, not part of the current app.</p>
          </div>
        </section>

        <section id="work" className="wrap work">
          <h2>More work you can try</h2>
          <div className="pair">
            <article className="blue">
              <Konek />
              <h3>Konek+</h3>
              <p>Digital business cards. Tap a card and your profile opens. Edit it once and every card stays current.</p>
              <p className="made">Next.js, Supabase</p>
              <a className="plain" href="https://konek-plus.vercel.app" target="_blank" rel="noreferrer">Open Konek+</a>
            </article>
            <article className="ink">
              <Court />
              <h3>SPUR+FIT</h3>
              <p>Pickleball court booking with a gear shop and a staff dashboard for schedules, payments and stock.</p>
              <p className="made">Next.js, Supabase, 3D scenes</p>
              <a className="plain" href="https://spur-fit-sigma.vercel.app" target="_blank" rel="noreferrer">Open SPUR+FIT</a>
            </article>
          </div>

          <article id="bukid" className="bukid">
            <img src={`${base}bukid.webp`} width="1280" height="800" loading="lazy" alt="Bukid Resto Cafe website, showing the cafe entrance and a Reserve a Table button" />
            <div>
              <h3>Bukid Resto Cafe</h3>
              <p>A website for a mountain-view restaurant in Barili, Cebu. Every section leads to a table reservation, a message or directions.</p>
              <p className="made">React, Tailwind CSS, Google Sheets</p>
            </div>
          </article>
        </section>

        <section id="koredor" className="koredor">
          <div className="wrap">
            <div className="story">
              <h2>Koredor</h2>
              <div>
                <p className="lead">My current job. At Pioneers Plus, I help build the platform home improvement contractors use to take a job from first lead to final payment.</p>
                <ul>
                  <li>Permit documents that homeowners sign from an emailed link</li>
                  <li>Team and job chat that alerts the right people</li>
                  <li>Access rules that control what each role can see</li>
                  <li>Accounting, scheduling and material ordering</li>
                </ul>
                <p className="made">React, TypeScript, Supabase, PostgreSQL</p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="wrap services">
          <h2>What I can build for you</h2>
          <ul>{services.map(s => <li key={s.need}><h3>{s.need}</h3><p>{s.what}</p><a className="plain" href={s.href}>See {s.proof}</a></li>)}</ul>
        </section>

        <section className="wrap others">
          <h2>Other projects</h2>
          <ul>{others.map(o => <li key={o.name}><b>{o.name}</b><span>{o.what}</span>{o.href && <a className="plain" href={o.href} target="_blank" rel="noreferrer" aria-label={`Visit ${o.name}`}>Visit</a>}</li>)}</ul>
        </section>

        <div className="stripes" aria-hidden="true" />
        <section id="about" className="about">
          <div className="wrap two">
            <img src={`${base}lester.webp`} width="720" height="803" loading="lazy" alt="Lester Royales in a denim jacket and glasses" />
            <div>
              <h2>Hi, I'm Lester.</h2>
              <p className="lead">I'm from Barili, a town in southern Cebu. I like software you can see working: a pump that starts, a table that gets booked, a form that gets signed.</p>
              <Facts items={[
                ['Now', 'Software Developer at Pioneers Plus, since March 2026'],
                ['Studied', 'BS Information Technology, Cebu Technological University – Barili Campus, 2025'],
                ['Led', 'Vice Governor, Computer Studies Society, 2023–2024'],
                ['Works with', 'React, Next.js, TypeScript, Node.js, PostgreSQL, Supabase, Flutter, Kotlin'],
              ]} />
              <a className="btn blue-btn" href={`${base}lester-royales-cv.pdf`} download>Download my CV</a>
            </div>
          </div>
        </section>
        <Contact />
      </main>

      <footer><div className="wrap"><p>Lester Royales, Cebu, Philippines</p><nav aria-label="Social links">{socials.map(([n, h]) => <a key={n} href={h} target="_blank" rel="noreferrer">{n}</a>)}</nav></div></footer>
    </>
  )
}
