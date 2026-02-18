import rossing from "@/assets/rossing-logo.png";
import fnb from "@/assets/fnb-logo.jpg";
import westair from "@/assets/westair-logo.jpg";
import cmb from "@/assets/cmb-logo.jpg";
import b2gold from "@/assets/b2gold-logo.jpg";

const partners = [
  { src: b2gold, alt: "B2Gold Namibia", name: "B2Gold Namibia" },
  { src: fnb, alt: "FNB Namibia", name: "FNB" },
  { src: rossing, alt: "The Rössing Foundation", name: "The Rössing Foundation" },
  { src: westair, alt: "Westair", name: "Westair" },
  { src: cmb, alt: "CMB.Tech", name: "CMB.Tech" },
];

export default function Partners() {
  // Create multiple copies for truly seamless infinite scroll
  // Using 4 copies ensures smooth continuous rotation
  const scrollPartners = [...partners, ...partners, ...partners, ...partners];

  return (
    <section className="bg-white border-t-4 border-secondary shadow-lg py-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6">
          <span className="text-primary font-bold text-xs uppercase tracking-widest whitespace-nowrap">
            Proudly Supported By:
          </span>
          
          {/* Scrolling carousel container */}
          <div className="relative w-full overflow-hidden">
            {/* Gradient fade overlays for smooth edges */}
            <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />
            
            {/* Scrolling logos wrapper - seamless infinite rotation */}
            <div className="flex items-center gap-10 sm:gap-16 partners-scroll">
              {scrollPartners.map((partner, index) => (
                <div
                  key={`${partner.name}-${index}`}
                  className="flex-shrink-0 partner-logo"
                  style={{
                    animationDelay: `${(index % partners.length) * 1.2}s`,
                  }}
                >
                  <img
                    src={partner.src}
                    alt={partner.alt}
                    className="h-12 sm:h-16 w-auto object-contain"
                    title={partner.name}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        .partners-scroll {
          animation: scrollRotate 50s linear infinite;
          width: fit-content;
          display: flex;
          will-change: transform;
        }
        
        @keyframes scrollRotate {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-100% / 4));
          }
        }
        
        .partner-logo {
          animation: fadeInOut 10s ease-in-out infinite;
        }
        
        @keyframes fadeInOut {
          0%, 100% {
            opacity: 0.5;
            transform: scale(0.9);
          }
          20%, 80% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  );
}

