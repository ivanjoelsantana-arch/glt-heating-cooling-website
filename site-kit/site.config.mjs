// site.config.mjs · GLT Heating & Cooling (GLT Service Professionals), Winnipeg + Steinbach, Manitoba.
// Every review below is a real Google review, copied from GLT's two Google Business listings
// (Winnipeg: 601 Lagimodiere Blvd #7, Steinbach: 70 PTH 12N Unit B). Trimmed with "…" and obvious
// typos lightly fixed (e.g. "on.oir" -> "in our"), never reworded.
// Edit copy here, then run:  node stamp.mjs   (no render step: this site uses GLT's own photos)

export default {
  slug: 'glt',
  template: 'service',            // service-business long-form template (templates/service.mjs)
  wm: 'GLT',
  concept: 'Heating & Cooling',
  title: 'GLT Heating & Cooling · Winnipeg & Steinbach HVAC, Plumbing, Electrical',
  description: 'Furnace, air conditioning, heat pump, plumbing and electrical service across Winnipeg, Steinbach and southern Manitoba. 24/7 emergency service. 530+ Google reviews.',

  // ---- design (OKLCH; tinted neutrals pulled from GLT blue #0063a8; one accent = GLT orange #df9826) ----
  font: 'Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=Instrument+Serif:ital@0;1',
  palette: {
    night:   'oklch(0.165 0.032 254)',
    night2:  'oklch(0.205 0.038 254)',
    night3:  'oklch(0.255 0.042 254)',
    snow:    'oklch(0.965 0.007 85)',
    snowDim: 'oklch(0.79 0.02 250)',
    paper:   'oklch(0.968 0.008 82)',
    paper2:  'oklch(0.935 0.013 78)',
    coal:    'oklch(0.21 0.03 254)',
    coalDim: 'oklch(0.46 0.026 254)',
    blue:    'oklch(0.505 0.128 250)',   // GLT blue
    blueLit: 'oklch(0.63 0.15 250)',     // GLT blue, lifted for dark grounds
    ember:   'oklch(0.75 0.145 68)',     // GLT orange: the single accent
    emberHot:'oklch(0.67 0.175 48)',
  },

  // ---- business facts (from gltservice.ca, Google, BBB) ----
  phone: '204.334.4328', tel: '+12043344328', email: 'info@gltservice.ca',
  hours: 'Mon to Fri, 8 am to 4:30 pm',
  emergency: 'After-hours emergency service 24/7',
  locations: [
    { city: 'Winnipeg', addr: '601 Lagimodiere Blvd, Unit 7', rating: '4.7', count: '350+', map: 'https://www.google.com/maps/search/?api=1&query=GLT+Heating+%26+Cooling+601+Lagimodiere+Blvd+Winnipeg', embed: 'GLT Heating & Cooling, 601 Lagimodiere Blvd, Winnipeg, MB' },
    { city: 'Steinbach', addr: '70 PTH 12N, Unit B', rating: '4.8', count: '180+', map: 'https://www.google.com/maps/search/?api=1&query=GLT+Heating+and+Cooling+70+PTH+12N+Steinbach', embed: '49.5380877,-96.6894669' },
  ],
  social: {
    facebook: 'https://www.facebook.com/gltservice/',
    instagram: 'https://www.instagram.com/gltheatingandcooling/',
    linkedin: 'https://www.linkedin.com/company/glt-heating-cooling/',
  },

  // ---- hero ----
  hero: {
    eye: '24/7 emergency service · Winnipeg & Steinbach',
    lines: ['The furnace quit.', 'It’s −35°.', '<em>Breathe.</em>'],
    lede: 'GLT has kept Manitoba homes warm for over 20 years. Read our 530+ Google reviews and the same words keep coming up: <b>same day, honest, explained everything, cleaned up after.</b>',
    chip: { q: 'Showed up on time and did a great job… He showed and explained it to me so I could understand the issue… Cleaned everything up afterwards.', n: 'Dave H.', where: 'Winnipeg' },
  },

  marquee: ['4.8★ Google · Steinbach', '4.7★ Google · Winnipeg', 'BBB A+ · Accredited since 2005', 'Premier dealer · Lennox · Bryant · KeepRite', '24/7 emergency service', '20+ years in Manitoba', 'Heating · Cooling · Plumbing · Electrical'],

  // ---- the problem (agitate) ----
  truth: {
    lab: 'Let’s be honest',
    h: 'You’re not afraid of a broken furnace. <em>You’re afraid of the contractor.</em>',
    lead: 'Everyone in Manitoba has a story.',
    burns: [
      'The tech who said “sometime Tuesday” and never came.',
      'The quote that quietly doubled by the time the invoice showed up.',
      'The “you need a whole new system” speech from someone paid to sell one.',
      'The crew that rushed out, leaving a mess and a new rattle.',
      'The office that stopped calling back the day the cheque cleared.',
    ],
    turn: 'So we’re going to do something most contractors won’t. We’ll name every worry you have, out loud, and let our customers answer them. <b>In their own words, straight from Google.</b>',
  },

  // ---- the seven objections. Each answered with max 2 real Google reviews ----
  worriesHead: { lab: 'The seven worries', h: 'Your biggest worries about hiring a contractor. <em>Answered by people who had them.</em>' },
  worries: [
    {
      q: 'I’ll be waiting two weeks with no heat.',
      a: 'Same day. Next morning. <em>Or a heater in your living room while the part arrives.</em>',
      p: 'In a Manitoba January, a slow contractor isn’t an inconvenience. It’s frozen pipes. Our trucks carry the common parts, our emergency line runs 24/7, and when a full replacement can’t happen today, we’ve set up temporary heat so your home stays warm until it can.',
      img: 'obj-1.webp', pos: '50% 40%', alt: 'GLT technician working outdoors in deep Manitoba snow',
      reviews: [
        { n: 'Lindsey B.', where: 'Winnipeg', s: 5, q: 'They were prompt to investigate my furnace malfunction (within 3 hours)… The final verdict was a new furnace which was installed the very next day and at a very fair price. In the meantime my home was heated with a temporary heater to prevent my pipes from freezing as this occurred in Dec/19.' },
        { n: 'Allan B.', where: 'Winnipeg', s: 5, q: 'I called in at approximately 8:15 and was given a 10:00 appointment for furnace repair. They arrived at 9:30… and had the part in his truck, so the repair was completed in short order.' },
      ],
    },
    {
      q: 'They’ll just tell me I need a whole new system.',
      a: 'We fix what can be fixed. <em>Even when replacing it would pay us more.</em>',
      p: 'Our techs diagnose first and sell second. If your system has good years left, you’ll hear it from us, plus what it will realistically take to keep it running. Plenty of our customers first called us for a second opinion, and kept their money.',
      img: 'obj-2.webp', pos: '60% 50%', alt: 'GLT technician repairing a furnace instead of replacing it',
      reviews: [
        { n: 'Michelle A.', where: 'Steinbach', s: 5, q: 'I called GLT for a second opinion on the advice to replace my furnace, and I’m so glad I did!… Jess was extremely thorough, very knowledgeable, kept me informed every step with pictures… Turns out the furnace is fine!… have saved the cost of a new furnace!' },
        { n: 'Gary C.', where: 'Steinbach', s: 5, q: 'We had GLT Heating and Cooling come to give us a quote on replacing our furnace and AC unit. They serviced our older equipment and said it did not require replacing. Two other companies were more than happy to spend our money. Thankyou GLT for the honesty.' },
      ],
    },
    {
      q: 'The final bill won’t match the quote.',
      a: 'Your options and their prices, on the table <em>before a single tool comes out.</em>',
      p: 'Repair or replace. Good or better. You see every option with its cost and timeline attached, then you choose, with zero pressure. No mystery line items, no “while we were in there” surprises.',
      img: 'obj-3.webp', pos: '42% 40%', alt: 'A GLT consultant walking homeowners through their options and pricing',
      reviews: [
        { n: 'Mike D.', where: 'Winnipeg', s: 5, q: 'On site staff are always polite and helpful, giving repair/maintenance options with clear outlines on cost and timelines… Sales staff had great communication about pricing. Everything in the transaction was quick and clearly stated.' },
        { n: 'Earl T.', where: 'Steinbach', s: 4, q: 'I don’t give a 5 so this is one of the highest review I did… Arrived on time, check for options and ended up I spent less than I expected. Sometimes the honesty integrity of the business makes the paying painless.' },
      ],
    },
    {
      q: 'I’ll be left in the dark about everything.',
      a: 'You’ll know what we found, what we did and why. <em>Often with photos.</em>',
      p: 'Our techs talk you through it while they work, show you what they’re seeing, and leave you understanding your own system better than when they arrived. Ask anything. Answering is part of the job, not an upsell.',
      img: 'obj-4.webp', pos: '50% 45%', alt: 'Smiling GLT technician with tools laid out beside an air handler',
      reviews: [
        { n: 'Clarence P.', where: 'Winnipeg', s: 5, q: 'Allan was fantastic. Very thorough. Involved me to see the results using photos. Went the extra step. Even checked the battery life of my thermostat… Our air flow was noticeably better.' },
        { n: 'Luis', where: 'Winnipeg', s: 5, q: 'We dealt with Elias and this guy knows his stuff and was really great at explaining what he was going to do and why. When he left i knew more about HRV systems than I’ve ever known.' },
      ],
    },
    {
      q: 'They’ll rush the job and disappear.',
      a: 'We stay until it’s right. <em>Then we leave it cleaner than we found it.</em>',
      p: 'Mats down at the door. Every system tested before we pack up. Every scrap of packaging goes back on the truck. And if the job turns out bigger than the estimate, we don’t vanish. We stay and finish it properly.',
      img: 'obj-5.webp', pos: '50% 60%', alt: 'Finished GLT ductless heat pump install with the homeowner and their dog',
      reviews: [
        { n: 'Dianna N.', where: 'Winnipeg', s: 5, q: 'Scott, Ian, and Craig are awesome installers! If I wasn’t home I wouldn’t even know 3 men had spent the day dismantling and installing a furnace because there was nothing to clean up… Manitoba Hydro came today to inspect the installation. Of course it passed AND he was very impressed with the pipe welding!' },
        { n: 'Julia S.', where: 'Winnipeg', s: 5, q: 'The job was bigger than our first assessment but the GLT techs stayed until the work was completed fully and professionally. Very satisfied!' },
      ],
    },
    {
      q: 'Once they’re paid, they’re gone.',
      a: 'Some customers have had the same company, <em>and the same techs, for 20 years.</em>',
      p: 'We would rather keep you for twenty years than charge you once. If something isn’t right after the job, call us and we come back to make it right. It’s why so many of our reviews start with “we’ve used GLT for years.”',
      img: 'obj-6.webp', pos: '50% 62%', alt: 'The full GLT Heating & Cooling team',
      reviews: [
        { n: 'Tim D.', where: 'Winnipeg', s: 4, q: 'Had problems with installation and GLT did everything possible to resolve the issue. The big deal is what happens when things go bad. It happened here and GLT resolved the issue quickly, efficiently and to my satisfaction.' },
        { n: 'Norine B.', where: 'Winnipeg', s: 5, q: 'We have been using GLT for 20 years and that should tell you something. Always there when you need them and some of the technicians have been there working there just as long.' },
      ],
    },
    {
      q: 'It’ll die on a weekend and I’ll be stuck.',
      a: 'Nights. Weekends. Boxing Day. <em>Someone picks up.</em>',
      p: 'Furnaces don’t break on business hours, so our emergency line doesn’t keep them. Call 204.334.4328 any hour of any day. And Advantage Plus members never pay overtime or after-hours charges.',
      img: 'obj-7.webp', pos: '42% 50%', alt: 'GLT 24 hour service truck in a winter parking lot',
      reviews: [
        { n: 'Garry B.', where: 'Steinbach', s: 5, q: 'Last winter when we were away on holidays I received a call from my neighbour that the temp in our house was at +2. From Dominican I called GLT and it was after hours. Within an hour I received a call from my neighbour saying the GLT tech had been over and house was back up to 18 degrees.' },
        { n: 'Joe F.', where: 'Winnipeg', s: 5, q: 'Excellent Service. Had an issue Christmas Day with Hot Water Tank. Called on Boxing Day in the Morning, up and running by afternoon.' },
      ],
    },
  ],
  verdict: { h: 'Seven worries. Fourteen answers. <em>None of them written by us.</em>', p: 'That’s the whole pitch. If our customers can’t convince you, nothing we write will.' },

  // ---- the people ----
  people: {
    lab: 'The people',
    h: 'Customers don’t review a company. <em>They review whoever showed up.</em>',
    p: 'Read our reviews and you notice something. People remember names. The tech they now request every visit. The one who found what the last company missed. The install crew whose work passed Manitoba Hydro inspection with a compliment on the welding.',
    names: ['Ian', 'Jessica', 'Craig', 'Logan', 'Josh', 'John', 'Juno', 'Kevin', 'Garth', 'Allan', 'Elias', 'Mason', 'Drew', 'Cam', 'Claude', 'Scott', 'Christian', 'Nicole', 'Alicia', 'Roman'],
  },

  // ---- services ----
  servicesHead: { lab: 'What we do', h: 'One call for <em>the whole house.</em>', p: 'Heating, cooling, plumbing, electrical and indoor air. One team, one number, technicians who know what a Manitoba winter does to a home.' },
  services: [
    { t: 'Furnaces', d: 'Repair, replacement and tune-ups. High-efficiency installs, usually done in a day.', img: 'svc-furnace.webp', href: 'https://gltservice.ca/furnaces-air-filtration/' },
    { t: 'Air conditioning & heat pumps', d: 'Central air, ductless mini-splits and cold-climate heat pumps.', img: 'svc-heatpump.webp', href: 'https://gltservice.ca/air-conditioners/' },
    { t: 'Plumbing & water heaters', d: 'Tanks, tankless, fixtures, shut-off valves, softeners and filtration.', img: 'svc-plumbing.webp', href: 'https://gltservice.ca/plumbing-electrical/' },
    { t: 'Electrical', d: 'Panel and sub-panel upgrades, dedicated circuits, outlets, troubleshooting.', img: 'svc-electrical.webp', href: 'https://gltservice.ca/plumbing-electrical/' },
    { t: 'Indoor air & radon', d: 'Duct cleaning, HRVs, humidifiers, filtration and radon mitigation.', img: 'svc-air.webp', href: 'https://gltservice.ca/indoor-air-quality/' },
  ],

  // ---- Advantage Plus (from gltservice.ca/advantage-plus) ----
  plus: {
    lab: 'Advantage Plus membership',
    h: 'Never think about <em>your furnace again.</em>',
    p: 'One convenient monthly payment. Two precision tune-ups a year. And when something does go wrong, you skip the line and skip the after-hours bill.',
    perks: [
      ['Annual furnace tune-up', '21-point heating inspection, burners to flue draft'],
      ['Annual A/C tune-up', '10-point cooling inspection before the first heatwave'],
      ['15% off all repairs and services', 'On every call, for as long as you’re a member'],
      ['No overtime or after-hours charges', 'A 2 am Sunday call costs the same as Tuesday at 10'],
      ['Priority placement', 'Members move to the front of the queue'],
      ['We call you to book', 'You never have to remember another tune-up'],
    ],
    review: { n: 'Ron & Darlene L.', where: 'Winnipeg', q: 'We have a maintenance program where they service the furnace in the fall and air conditioner in the spring. We think the program is good value to head off more costly problems and from a safety perspective.' },
    href: 'https://gltservice.ca/advantage-plus/',
  },

  // ---- the carousel: 21 real Google reviews (none repeated from the objections above) ----
  reviewsHead: { lab: '530+ Google reviews', h: 'Don’t take our word for it. <em>Take theirs.</em>' },
  reviews: [
    { n: 'Nicole L.', where: 'Winnipeg', s: 5, q: 'GLT saved the day! My central air in my 6 year old home broke down during the heatwave. They were able to come same day to diagnose the issue… Cam made sure to take the time to explain all of my options… I will be a lifelong GLT client thanks to their honest, and timely service!' },
    { n: 'Derek B.', where: 'Steinbach', s: 5, q: 'Called early in the morning during business hours, by 10am I had a technician at my house and by 11am I had my AC working again. Incredible service and would highly recommend to anyone else!' },
    { n: 'Phyllis S.', where: 'Winnipeg', s: 5, q: 'So pleased with diagnosis of ac issue rather than trying to talk me into new unit. They deserve full trust which is a bonus.' },
    { n: 'Dustin L.', where: 'Winnipeg', s: 5, q: 'They were able to send out a technician for 8am the day after we called… I have used two other local companies and recently cancelled a ‘vip’ subscription with a competitor… With GLT, the service was ‘vip’ level without paying a premium.' },
    { n: 'Daryl S.', where: 'Steinbach', s: 5, q: 'The estimate was done the day I called, and the furnace install was finished by the end of the week… The installers were courteous, tidy, and thorough. In addition, they were extremely pleasant with my young kids being curious and asking them questions.' },
    { n: 'Kara G.', where: 'Winnipeg', s: 5, q: 'Have been using GLT for many years. The techs are exceptional, as is the service. Prompt, reliable and no upselling. They are the best!!!' },
    { n: 'Debra Y.', where: 'Winnipeg', s: 5, q: 'Very honest. Told us that our unit was not worth fixing. Didn’t charge us for the visit.' },
    { n: 'Tiffany M.', where: 'Winnipeg', s: 5, q: 'I have used a variety of other companies in the past and NO ONE cleaned the furnace as well as GLT. He pulled out some pan that had clearly never been cleaned before by previous companies. I will only use GLT from now on.' },
    { n: 'Michael S.', where: 'Steinbach', s: 5, q: 'We are seniors with health issues and unable to withstand the excessive heat. They were kind enough to accommodate us very quickly. We would highly recommend this company. We are grateful and thankful to GLT.' },
    { n: 'Harry W.', where: 'Winnipeg', s: 5, q: 'I was inclined to get a “higher end” furnace, but GLT discouraged me from doing so, and gave reasons for the advice they gave. When GLT did install the new furnace, they were neat and tidy, and then took time to explain the operation of the new furnace and thermostat.' },
    { n: 'Ryan W.', where: 'Winnipeg', s: 5, q: 'Service guy (Ian) was excellent. Was able to identify the issue and fix at a great price, and same day during a heat wave. Highly recommend.' },
    { n: 'Mark T.', where: 'Steinbach', s: 5, q: 'I feel like they did excellent work, they explained everything they were doing and why. They didn’t just over sell me parts. Excellent work at a excellent price!' },
    { n: 'Megan D.', where: 'Winnipeg', s: 5, q: 'She even fixed an issue I didn’t know could be fixed that was caused by an improper setup from a previous company. Now my house heats up quicker thanks to her catch… This was my first experience with GLT and I will use them again in the future thanks to Jessica.' },
    { n: 'Larry M.', where: 'Steinbach', s: 5, q: 'Amazing company to deal with. From the office people that help set up your service call to the service techs. Professional, friendly, and knowledgeable. Very possibly the best company in the business.' },
    { n: 'Cliff B.', where: 'Winnipeg', s: 5, q: 'John… gave us options to repair or replace the A/C and explained both options thoroughly with no pressure… Juno and Kevin did a great job replacing our A/C, showed up exactly on time and everything done in 4.5 hours.' },
    { n: 'Karen P.', where: 'Winnipeg', s: 5, q: 'We have been many years with GLT, they are always consistent, honest, on time, quality work, good advice and reliable. They always call to schedule cleanings which is helpful because I always forget.' },
    { n: 'Bob B.', where: 'Steinbach', s: 5, q: 'Very courteous and knowledgeable technician! Didn’t attempt to up sell me on air conditioner or furnace! Very satisfied with service!' },
    { n: 'Wendy G.', where: 'Winnipeg', s: 5, q: 'We comparison shopped and their prices were very fair and we wanted to support local. Installation was swift, efficient and clean. We are very happy with the product, price and service we received from GLT.' },
    { n: 'Brian M.', where: 'Steinbach', s: 5, q: 'I especially appreciate their review of my equipment, letting me know current shape of equipment and what I might see in the future few years, allowing me to plan ahead if necessary. I recommend this business.' },
    { n: 'Kris Y.', where: 'Winnipeg', s: 5, q: 'He did an amazing job fixing my central air conditioner and was so positive, kind & upbeat!… Fast, efficient, polite & professional! Thank you Josh!' },
    { n: 'Ian M.', where: 'Winnipeg', s: 5, q: 'GLT installed and have maintained our furnace and heat pump for 16 years and we have been very happy with the professionalism and high quality of service.' },
  ],
  reviewsLink: 'https://www.google.com/maps/search/GLT+Heating+%26+Cooling+Manitoba',

  // ---- map ----
  visit: { lab: 'Find us', h: 'Two shops. <em>One standard.</em>', p: 'Drop by, ask a question, or just put a face to the name. Same team and the same standards in Winnipeg and Steinbach.' },

  // ---- close ----
  close: {
    lab: 'Save this number',
    h: 'It’s going to be −30 again soon. <em>Save the number now.</em>',
    p: 'Book a tune-up, get a no-pressure quote, or get the heat back on tonight. Same team, same number, any hour.',
    ps: '<b>P.S.</b> Still comparing contractors? Good. Read what 530 of your neighbours wrote about us, then call whoever earned it.',
  },

  // GLT wordmark, traced from gltservice.ca/wp-content/themes/gltservice/images/logo.png (viewBox 0 0 1200 531)
  logo: {
    vb: '0 0 1200 531',
    paths: [
      'M358.1,0.0 482.5,0.0 459.0,122.3 458.0,123.2 452.0,123.2 316.0,120.8 293.0,120.8 280.0,121.6 255.0,124.8 239.0,128.8 224.0,134.9 214.0,140.8 206.0,146.8 199.0,153.4 187.8,167.0 176.9,186.0 168.6,206.0 160.8,231.0 152.8,267.0 148.8,292.0 146.8,310.0 146.1,337.0 146.7,347.0 148.7,359.0 150.8,367.0 154.9,377.0 159.7,385.0 166.0,392.1 171.0,396.3 179.0,401.1 189.0,405.3 196.0,407.4 205.0,409.3 221.0,411.3 268.0,411.7 284.0,410.9 299.6,332.0 232.0,331.6 231.0,331.0 294.0,223.2 296.0,222.0 439.0,222.2 439.5,223.0 409.9,374.0 381.4,530.0 168.0,530.2 142.0,527.1 126.0,523.3 108.0,517.2 91.0,509.3 73.0,498.4 57.0,486.2 42.0,471.8 28.8,455.0 18.5,437.0 10.9,418.0 4.8,395.0 1.7,375.0 -0.3,343.0 0.7,316.0 3.7,287.0 8.8,256.0 15.6,224.0 25.6,188.0 36.8,157.0 48.7,131.0 60.8,110.0 71.8,94.0 84.8,78.0 98.0,64.5 113.0,51.8 129.0,40.7 143.0,32.7 162.0,23.7 181.0,16.7 199.0,11.6 222.0,6.8 242.0,3.9 278.0,0.8Z',
      'M530.0,0.0 673.0,0.0 674.0,0.1 674.5,1.0 595.2,407.0 596.0,408.1 708.0,408.4 780.0,530.0 425.9,530.0 526.8,12.0 528.8,2.0Z',
      'M731.5,0.0 1199.2,0.0 1126.0,121.7 1007.0,121.9 1005.5,123.0 928.4,523.0 927.2,529.0 926.0,530.0 783.0,530.0 782.0,529.9 781.6,529.0 860.4,123.0 860.0,122.1 859.0,121.9 708.0,121.7 707.6,121.0Z',
    ],
  },
};
