import { Link } from 'react-router-dom'
import Particles from '../components/Particles'
import SplitText from '../components/SplitText'

const features = ['Live Preview', 'Professional Templates', 'Export to PDF', 'ATS Friendly']

const LandingPage = () => {
  return (
    <main className="relative min-h-screen overflow-hidden" style={{ backgroundColor: '#0B1829' }}>

      {/* Particle animation background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Particles
          particleColors={['#FFFFFF', '#93C5E8', '#4A7FA5', '#60DFFF', '#B8E0FF', '#E0F2FF']}
          particleCount={600}
          particleSpread={10}
          speed={0.10}
          particleBaseSize={120}
          sizeRandomness={2}
          alphaParticles={true}
          moveParticlesOnHover={true}
          particleHoverFactor={1.2}
          disableRotation={false}
          cameraDistance={30}
        />
      </div>

      <section
        className="relative mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center justify-center px-6 text-center"
        style={{ zIndex: 1 }}
      >
        <p
          className="mb-5 rounded-full border px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em]"
          style={{ borderColor: 'rgba(208,223,240,0.35)', color: '#93C5E8', backgroundColor: 'rgba(30,58,95,0.45)', backdropFilter: 'blur(6px)' }}
        >
          <SplitText
            text="Resume Builder Studio"
            tag="span"
            splitType="chars"
            delay={40}
            duration={0.8}
            ease="back.out(1.7)"
            from={{ opacity: 0, y: 12 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.2}
            rootMargin="0px"
            textAlign="center"
          />
        </p>
        <h1
          className="max-w-4xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl"
          style={{ color: '#F0F6FF' }}
        >
          <SplitText
            text="Build Your Professional Resume in Minutes"
            tag="span"
            splitType="words"
            delay={80}
            duration={1.1}
            ease="power4.out"
            from={{ opacity: 0, y: 50 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.2}
            rootMargin="0px"
            textAlign="center"
          />
        </h1>
        <p className="mt-4 max-w-xl text-sm sm:text-base" style={{ color: '#93C5E8' }}>
          <SplitText
            text="Create a polished resume with live editing, elegant templates, and one-click PDF export."
            tag="span"
            splitType="words"
            delay={30}
            duration={0.9}
            ease="power3.out"
            from={{ opacity: 0, y: 20 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.2}
            rootMargin="0px"
            textAlign="center"
          />
        </p>

        <Link
          to="/builder"
          className="mt-8 inline-flex items-center rounded-full px-9 py-3 text-sm font-extrabold text-white transition hover:scale-[1.03]"
          style={{
            backgroundColor: '#1E3A5F',
            outline: '2px solid rgba(96,223,255,0.55)',
            outlineOffset: '2px',
            boxShadow: '0 0 12px 3px rgba(96,223,255,0.35), 0 6px 24px rgba(74,127,165,0.45)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#4A7FA5'
            e.currentTarget.style.boxShadow = '0 0 22px 6px rgba(96,223,255,0.6), 0 6px 28px rgba(74,127,165,0.6)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#1E3A5F'
            e.currentTarget.style.boxShadow = '0 0 12px 3px rgba(96,223,255,0.35), 0 6px 24px rgba(74,127,165,0.45)'
          }}
        >
          Create Resume
        </Link>

        <style>{`
          @keyframes featureGlow {
            0%, 100% { box-shadow: 0 0 6px 1px rgba(96,223,255,0.18); }
            50% { box-shadow: 0 0 14px 4px rgba(96,223,255,0.38); }
          }
          .feature-box {
            transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease, background-color 0.25s ease;
            animation: featureGlow 3s ease-in-out infinite;
          }
          .feature-box:hover {
            transform: translateY(-5px) scale(1.04);
            box-shadow: 0 0 22px 6px rgba(96,223,255,0.55), 0 8px 24px rgba(74,127,165,0.4) !important;
            border-color: rgba(96,223,255,0.7) !important;
            background-color: rgba(74,127,165,0.35) !important;
          }
        `}</style>
        <div className="mt-14 grid w-full max-w-3xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature}
              className="feature-box rounded-2xl p-4 text-sm font-semibold"
              style={{
                border: '1.5px solid rgba(96,223,255,0.35)',
                backgroundColor: 'rgba(30,58,95,0.35)',
                backdropFilter: 'blur(8px)',
                color: '#D0DFF0',
              }}
            >
              {feature}
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default LandingPage
