export default function OurStory() {
  return (
    <section className="w-full py-20 lg:py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-gutter">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <img
                className="w-full aspect-[4/5] object-cover"
                data-alt="Architectural view of Al-Masjid an-Nabawi in Madinah with its iconic white shading umbrellas open under a clear warm sky, peaceful courtyard, subtle gold and emerald tones, high resolution photography"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAonFEitadVpbi63DhmiXVbm8SuB_W-bcrzrfvAb2FJdKu6Z8svIIcburAHCfi-sQ8zW0qyzyBjKGM8yIi5SoTw1O1ng-yzIB9A9-GoWvKb7Am0H82BXcj4ffRGtJf30Qwo0KZVEDCUq3e5pzv5UnTdFfrP2_Jm7UOP-9fQmYmS-_NH6qeH7Bkg-uZWraWMSHXoXw01syLhdzPhXvuzJvKQpLicnMu-pJ5aczDYUhw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-container/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-on-primary">
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">
                  Our Heritage
                </span>
                <p className="font-headline-sm text-headline-sm mt-1">
                  Rooted in service, guided by sincerity.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-space-md">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              Our Story
            </span>
            <h2 className="font-headline-xl text-headline-xl text-primary">
              Established to Serve the Guests of Allah
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              GreenGrass Travels &amp; Tours Ltd was founded with a clear and
              humble purpose: to remove the stress, uncertainty, and logistical
              burdens that often accompany international pilgrimage travel.
              Inspired by the profound spiritual significance of Hajj and Umrah,
              our founders set out to build an agency where hospitality is
              treated as an act of service.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Over the years, we have grown from a close-knit family-led
              consultancy into a trusted travel partner for individuals,
              multi-generational families, and community groups. Our focus has
              always remained unchanged—listening attentively to each pilgrim's
              needs and delivering well-organised, dignified journeys.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              As we look to the future, we continue to refine our itineraries,
              strengthen our hospitality partnerships in Makkah and Madinah, and
              uphold the highest standards of care for every pilgrim entrusted
              to us.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
