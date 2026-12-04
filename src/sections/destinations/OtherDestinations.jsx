import SiteLink from "../../components/SiteLink";

export default function OtherDestinations() {
  return (
    <section className="w-full py-16 lg:py-24 bg-surface-container-low">
      <div className="max-w-[1280px] mx-auto px-gutter-mobile lg:px-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md pb-10">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-sm text-label-sm uppercase tracking-[0.2em] text-secondary">
              04 / Regional Landmarks
            </span>
            <h2 className="font-headline-xl text-headline-xl text-primary">
              Other Places Along the Journey
            </h2>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            Beyond the two sanctuaries, these historic Saudi Arabian locations
            enrich the spiritual and cultural arc of your pilgrimage.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
            <div className="aspect-[16/10] overflow-hidden bg-surface-container">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                data-alt="Historic Al-Balad district in Jeddah with traditional coral-stone architecture and carved wooden Roshan balconies bathed in warm afternoon sunlight, Red Sea coastal breeze, warm ivory and muted gold tones"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDA9fejdvByJ5Al891eIXumahyS5_BevuSCmXMx5Ubd_S4CHJJrPQ2n40Fnv7mELcuz2uYXckNyN3fgnsTHCBunnemsBZrQZ43tMr1wHUPduCLdio3mCtlpk7GWlPKxqoScp15xfsILAl5IjigEkkCT92v-OFckD0jN1qFsSY2BfXiNiXfw7QO_yEczoumUpHgeCbOQJMTECaIw-GLHrynBnGHU2mPGApVtMPja4GM"
              />
            </div>
            <div className="p-space-lg flex flex-col flex-1 justify-between gap-space-md">
              <div className="flex flex-col gap-space-xs">
                <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">
                  Gateway to the Haramain
                </span>
                <h3 className="font-headline-md text-headline-md text-primary">
                  Jeddah
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  The historic Red Sea port and primary arrival gateway for
                  international pilgrims, blending centuries-old Hijazi heritage
                  with modern high-speed rail links to Makkah.
                </p>
              </div>
              <SiteLink
                to="contact-us"
                className="inline-flex items-center gap-1.5 font-label-md text-label-md text-primary hover:text-secondary transition-colors"
              >
                <span>Explore Destination</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </SiteLink>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
            <div className="aspect-[16/10] overflow-hidden bg-surface-container">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                data-alt="Panoramic view of the valley of Mina and Mount Arafat with orderly white pilgrim tents nestled against rugged desert mountains under a clear morning sky, peaceful warm neutral and emerald tones"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB63LWP6ByjF55En4bBkqkl4LQpaoH8UWcc1205xg6B_yHr_FOiGqAFFBP59xrKWbB05PwO2WsSjLFSFXtVE1BBFFXVi53J83EFOt5f_fGu-l5-rGjxB8RnbggeuxcZ49iYh-N96rMqpzSxyi9PdEieFiOmBo4L_qDDTG9AAJ3f72SZhFs4eK1tSlKtvMFJI_fZbxnfr0y2nlOaA_zv--JkTP521oFcUk0WzvQDK5I"
              />
            </div>
            <div className="p-space-lg flex flex-col flex-1 justify-between gap-space-md">
              <div className="flex flex-col gap-space-xs">
                <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">
                  Sacred Plains of Hajj
                </span>
                <h3 className="font-headline-md text-headline-md text-primary">
                  Mina &amp; Arafat
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  The hallowed valleys outside Makkah where pilgrims stand in
                  supplication on the Day of Arafat and reside in the City of
                  Tents during the days of Hajj.
                </p>
              </div>
              <SiteLink
                to="hajj-and-umrah-packages"
                className="inline-flex items-center gap-1.5 font-label-md text-label-md text-primary hover:text-secondary transition-colors"
              >
                <span>Explore Destination</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </SiteLink>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
            <div className="aspect-[16/10] overflow-hidden bg-surface-container">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                data-alt="Scenic mountain terraces of Taif in Saudi Arabia with lush rose gardens, stone pathways, and misty Sarawat mountain peaks in soft morning light, tranquil emerald and warm ivory palette"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1M7XPsRC6M7ZazM_R81EH2lK0roU0LyTKJ-TANjiQ0GCEBuI2us6cUOOxvGuJk5cxLd5vkgSg40HzVEstX1LECWqdYivZ5nmFTT86mtTQYnG6o3OvNzKeVWT4C2L_n_Hkp9MKt24dBz6B5BE5YQm3X7A33GdEr11Erd1WJ7B1DP7iarmAYlDvMQuFCNYg4xGmBc2VYwhc0-u1z74LF7PdPdYHFCLlwMu4X__U1jM"
              />
            </div>
            <div className="p-space-lg flex flex-col flex-1 justify-between gap-space-md">
              <div className="flex flex-col gap-space-xs">
                <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">
                  Historic Mountain Retreat
                </span>
                <h3 className="font-headline-md text-headline-md text-primary">
                  Taif
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Set high in the Sarawat Mountains, Taif is renowned for its
                  cool climate, fragrant rose valleys, and deep connection to
                  early Islamic history.
                </p>
              </div>
              <SiteLink
                to="contact-us"
                className="inline-flex items-center gap-1.5 font-label-md text-label-md text-primary hover:text-secondary transition-colors"
              >
                <span>Explore Destination</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </SiteLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
