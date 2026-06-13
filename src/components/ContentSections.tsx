'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ContentSections() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0, filter: 'blur(8px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              end: 'top 62%',
              scrub: 1.2,
            },
          }
        );
      });

      gsap.fromTo(
        '.arch-card',
        { y: 44, opacity: 0, filter: 'blur(10px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          stagger: 0.12,
          ease: 'none',
          scrollTrigger: {
            trigger: '.architecture-grid',
            start: 'top 92%',
            end: 'top 58%',
            scrub: 1.3,
          },
        }
      );

      gsap.fromTo(
        '.location-visual',
        { scale: 0.94, opacity: 0, filter: 'blur(14px)' },
        {
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)',
          ease: 'none',
          scrollTrigger: {
            trigger: '.section-location',
            start: 'top 88%',
            end: 'top 55%',
            scrub: 1.2,
          },
        }
      );
gsap.to('.final-bg', {
  scale: 1,
  ease: 'none',
  scrollTrigger: {
    trigger: '.section-final',
    start: 'top bottom',
    end: 'bottom top',
    scrub: 1.4,
  },
    });
});

    return () => ctx.revert();
  }, []);

  return (
    <main className="content-sections">
      <div className="section-divider" />

      <section className="section-about">
        <div>
          <div className="section-label reveal">About</div>
          <h2 className="section-heading reveal">
            Where the forest becomes architecture.
          </h2>
        </div>

        <div className="section-body reveal">
          <p>
            KASKAD is a private forest residence designed as a quiet retreat
            between architecture and nature. The house opens gradually through
            glass, stone, shadow and warm interior light.
          </p>
          <p>
            Every transition is designed as a cinematic movement — from the
            exterior façade to the intimate corridor and the panoramic living
            space overlooking the surrounding landscape.
          </p>
        </div>
      </section>

      <section className="section-architecture">
        <div className="section-label reveal">Architecture</div>
        <h2 className="section-heading reveal">
          Minimal form. Maximum atmosphere.
        </h2>

        <div className="architecture-grid">
          <article className="arch-card">
            <div className="arch-number">01</div>
            <h3 className="arch-title">Stone</h3>
            <p className="arch-desc">
              Dark mineral surfaces anchor the residence into the forest floor.
            </p>
          </article>

          <article className="arch-card">
            <div className="arch-number">02</div>
            <h3 className="arch-title">Glass</h3>
            <p className="arch-desc">
              Panoramic openings dissolve the border between interior and nature.
            </p>
          </article>

          <article className="arch-card">
            <div className="arch-number">03</div>
            <h3 className="arch-title">Light</h3>
            <p className="arch-desc">
              Warm indirect lighting creates depth, silence and a sense of privacy.
            </p>
          </article>
        </div>
      </section>

      <section className="section-location">
        <div>
          <div className="section-label reveal">Location</div>
          <h2 className="section-heading reveal">
            Hidden within the northern forest line.
          </h2>
          <div className="location-coords reveal">
            56.8421° N / 37.6173° E
          </div>
        </div>

        <div className="location-visual">
          <div className="site-boundary">
            <div className="site-boundary-inner">
              <div className="house-marker">
                <div className="location-dot" />
              </div>

              <div className="site-label">
                <span>SITE PLAN</span>
                <span>PRIVATE FOREST RESIDENCE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-experience">
        <div className="experience-copy">
          <p className="section-label reveal">Experience</p>

          <h2 className="experience-heading reveal">
            A residence designed
            <br />
            for silence.
          </h2>

          <p className="experience-text reveal">
            Every space within KASKAD is designed to slow perception. Natural
            materials, filtered light and panoramic views create a continuous
            dialogue between architecture and landscape.
          </p>
        </div>

        <div className="experience-media">
          <img
            className="experience-main-image"
            src="/images/facade.jpg"
            alt="Facade"
          />

          <div className="experience-marquee">
            <div className="experience-marquee-track">
              <img src="/images/lounge.jpg" alt="Lounge" />
              <img src="/images/dining.jpeg" alt="Dining" />
              <img src="/images/bedroom.jpeg" alt="Bedroom" />
              <img src="/images/SPA.jpeg" alt="Spa" />
              <img src="/images/Terassa.jpg" alt="Terrace" />
              <img src="/images/corridor.jpg" alt="Corridor" />

              <img src="/images/lounge.jpg" alt="Lounge" />
              <img src="/images/dining.jpeg" alt="Dining" />
              <img src="/images/bedroom.jpeg" alt="Bedroom" />
              <img src="/images/SPA.jpeg" alt="Spa" />
              <img src="/images/Terassa.jpg" alt="Terrace" />
              <img src="/images/corridor.jpg" alt="Corridor" />
            </div>
          </div>
        </div>
      </section>

<section className="section-final">
  <div className="final-bg" />

  <div className="final-content reveal">
    <p className="section-label">Final Statement</p>

    <h2 className="final-title">
      Architecture that
      <br />
      belongs to the forest.
    </h2>

    <p className="final-text">
      KASKAD is not placed in nature. It is shaped by it.
    </p>
  </div>
</section>

      <footer className="site-footer">
        <div className="footer-brand">KASKAD</div>
        <div className="footer-copy">Private Forest Residence / 2026</div>
      </footer>
    </main>
  );
}