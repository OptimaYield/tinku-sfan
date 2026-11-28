// ⚙️ কনফিগারেশন — এখানে আপনার তথ্য বসান
const CONFIG = {
    whatsapp: '8801404579502',       // ← আপনার WhatsApp নম্বর (দেশের কোডসহ, + ছাড়া)
    email: 'devsparsho@gmail.com', // ← আপনার ইমেইল
    currency: '$'
};

const PRODUCTS = [
  {
    id: 'wildflower',
    name: 'Wildflower Study No. 1',
    category: 'floral',
    price: 48,
    featured: true,
    desc: 'A scattering of hand-stitched wildflowers on cream linen. Each bloom uses a different stitch — French knots for centers, satin stitch for petals.',
    art: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="300" fill="#f5efe6"/><g stroke="#6b7340" stroke-width="2" fill="none" stroke-dasharray="4 3" stroke-linecap="round"><path d="M150 260 Q120 200 90 150"/><path d="M150 260 Q160 200 190 140"/><path d="M150 260 Q150 200 150 130"/><path d="M150 260 Q180 210 220 170"/><path d="M150 260 Q130 210 70 180"/></g><g fill="#8a9250" stroke="#6b7340" stroke-width="1.5"><ellipse cx="120" cy="200" rx="8" ry="15" transform="rotate(-30 120 200)"/><ellipse cx="170" cy="195" rx="8" ry="15" transform="rotate(30 170 195)"/></g><g transform="translate(90 150)"><circle r="14" fill="none" stroke="#c17a5e" stroke-width="2" stroke-dasharray="3 3"/><circle r="5" fill="#d4a418"/></g><g transform="translate(190 140)"><circle r="14" fill="none" stroke="#d4685a" stroke-width="2" stroke-dasharray="3 3"/><circle r="5" fill="#d4a418"/></g><g transform="translate(150 130)"><circle r="12" fill="none" stroke="#c17a5e" stroke-width="2" stroke-dasharray="3 3"/><circle r="4" fill="#d4a418"/></g><g transform="translate(220 170)"><circle r="10" fill="none" stroke="#d4685a" stroke-width="2" stroke-dasharray="3 3"/><circle r="4" fill="#d4a418"/></g><g transform="translate(70 180)"><circle r="10" fill="none" stroke="#c17a5e" stroke-width="2" stroke-dasharray="3 3"/><circle r="4" fill="#d4a418"/></g></svg>`
  },
  {
    id: 'olive',
    name: 'Olive Branch',
    category: 'botanical',
    price: 35,
    featured: true,
    desc: 'Minimal olive branch with hand-stitched leaves in two shades of green. A quiet, meditative piece for a reading corner.',
    art: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="300" fill="#e8ddc8"/><path d="M50 250 Q100 180 150 150 Q200 120 250 50" stroke="#5e6b3c" stroke-width="2" fill="none" stroke-dasharray="5 3" stroke-linecap="round"/><g fill="#8a9250" stroke="#5e6b3c" stroke-width="1.2"><ellipse cx="100" cy="200" rx="6" ry="18" transform="rotate(-40 100 200)"/><ellipse cx="130" cy="175" rx="6" ry="18" transform="rotate(-60 130 175)"/><ellipse cx="160" cy="145" rx="6" ry="18" transform="rotate(-50 160 145)"/><ellipse cx="190" cy="115" rx="6" ry="18" transform="rotate(-40 190 115)"/><ellipse cx="220" cy="85" rx="6" ry="18" transform="rotate(-30 220 85)"/><ellipse cx="90" cy="220" rx="6" ry="18" transform="rotate(30 90 220)"/><ellipse cx="120" cy="190" rx="6" ry="18" transform="rotate(20 120 190)"/><ellipse cx="150" cy="160" rx="6" ry="18" transform="rotate(30 150 160)"/><ellipse cx="180" cy="130" rx="6" ry="18" transform="rotate(40 180 130)"/><ellipse cx="210" cy="100" rx="6" ry="18" transform="rotate(50 210 100)"/></g><g fill="#2c2c2c" stroke="#1a1a1a" stroke-width="1"><ellipse cx="115" cy="195" rx="5" ry="7"/><ellipse cx="155" cy="150" rx="5" ry="7"/><ellipse cx="195" cy="110" rx="5" ry="7"/></g></svg>`
  },
  {
    id: 'terra',
    name: 'Terra Abstract',
    category: 'abstract',
    price: 62,
    featured: true,
    desc: 'Wavy lines in terracotta and gold on oatmeal linen. Inspired by desert topography. Modern, warm, bold.',
    art: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="300" fill="#ddd0b8"/><g stroke="#b85c38" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M20 100 Q80 60 140 100 T260 100" stroke-dasharray="5 3"/><path d="M20 140 Q80 100 140 140 T260 140" stroke-dasharray="5 3"/><path d="M20 180 Q80 140 140 180 T260 180" stroke-dasharray="5 3"/><path d="M20 220 Q80 180 140 220 T260 220" stroke-dasharray="5 3"/></g><circle cx="150" cy="60" r="25" fill="none" stroke="#d4a418" stroke-width="2.5" stroke-dasharray="4 3"/><circle cx="150" cy="60" r="15" fill="none" stroke="#d4a418" stroke-width="2" stroke-dasharray="3 3"/></svg>`
  },
  {
    id: 'fern',
    name: 'Fern Frond',
    category: 'botanical',
    price: 44,
    featured: false,
    desc: 'Delicate fern frond with 14 hand-stitched leaflets. A botanical study that brings the forest indoors.',
    art: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="300" fill="#f5efe6"/><path d="M150 270 Q140 150 160 40" stroke="#5e6b3c" stroke-width="2" fill="none" stroke-dasharray="4 3" stroke-linecap="round"/><g fill="#8a9250" stroke="#5e6b3c" stroke-width="1"><ellipse cx="130" cy="230" rx="22" ry="6" transform="rotate(-20 130 230)"/><ellipse cx="170" cy="225" rx="22" ry="6" transform="rotate(20 170 225)"/><ellipse cx="128" cy="200" rx="20" ry="5" transform="rotate(-20 128 200)"/><ellipse cx="172" cy="195" rx="20" ry="5" transform="rotate(20 172 195)"/><ellipse cx="130" cy="170" rx="18" ry="5" transform="rotate(-20 130 170)"/><ellipse cx="172" cy="165" rx="18" ry="5" transform="rotate(20 172 165)"/><ellipse cx="134" cy="140" rx="15" ry="4" transform="rotate(-20 134 140)"/><ellipse cx="168" cy="135" rx="15" ry="4" transform="rotate(20 168 135)"/><ellipse cx="138" cy="110" rx="12" ry="3.5" transform="rotate(-20 138 110)"/><ellipse cx="164" cy="105" rx="12" ry="3.5" transform="rotate(20 164 105)"/><ellipse cx="142" cy="80" rx="9" ry="3" transform="rotate(-20 142 80)"/><ellipse cx="160" cy="75" rx="9" ry="3" transform="rotate(20 160 75)"/></g></svg>`
  },
  {
    id: 'poppy',
    name: 'Poppy Bloom',
    category: 'floral',
    price: 55,
    featured: false,
    desc: 'A single bold poppy in deep red, stitched with overlapping satin petals. Dramatic focal piece.',
    art: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="300" fill="#f0e8dc"/><path d="M150 260 Q140 200 155 150" stroke="#5e6b3c" stroke-width="2.5" fill="none" stroke-dasharray="5 3" stroke-linecap="round"/><path d="M150 220 Q120 210 110 190 Q130 195 150 210" stroke="#5e6b3c" stroke-width="2" fill="#7a8450" stroke-dasharray="4 2"/><g stroke="#b8342a" stroke-width="2" fill="#d14a3d" fill-opacity="0.85"><ellipse cx="140" cy="130" rx="22" ry="30" transform="rotate(-25 140 130)"/><ellipse cx="165" cy="125" rx="22" ry="30" transform="rotate(25 165 125)"/><ellipse cx="135" cy="155" rx="22" ry="28" transform="rotate(150 135 155)"/><ellipse cx="170" cy="150" rx="22" ry="28" transform="rotate(-150 170 150)"/></g><circle cx="152" cy="140" r="14" fill="#2c2c2c"/><circle cx="152" cy="140" r="14" fill="none" stroke="#1a1a1a" stroke-width="1.5" stroke-dasharray="2 2"/></svg>`
  },
  {
    id: 'lavender',
    name: 'Lavender Sprig',
    category: 'botanical',
    price: 38,
    featured: false,
    desc: 'Three lavender stalks with tight French-knot buds. Aromatic and calming — a miniature garden for your wall.',
    art: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="300" fill="#f5efe6"/><g stroke="#5e6b3c" stroke-width="2" fill="none" stroke-dasharray="4 3" stroke-linecap="round"><path d="M100 270 Q110 200 130 80"/><path d="M150 270 Q150 200 150 60"/><path d="M200 270 Q190 200 170 80"/></g><g fill="#7a5b9c" stroke="#5a3d7a" stroke-width="1"><circle cx="130" cy="80" r="4"/><circle cx="126" cy="95" r="4"/><circle cx="134" cy="95" r="4"/><circle cx="122" cy="110" r="4"/><circle cx="138" cy="110" r="4"/><circle cx="126" cy="125" r="4"/><circle cx="134" cy="125" r="4"/><circle cx="122" cy="140" r="4"/><circle cx="138" cy="140" r="4"/><circle cx="150" cy="60" r="5"/><circle cx="145" cy="78" r="4.5"/><circle cx="155" cy="78" r="4.5"/><circle cx="142" cy="96" r="4.5"/><circle cx="158" cy="96" r="4.5"/><circle cx="145" cy="114" r="4"/><circle cx="155" cy="114" r="4"/><circle cx="142" cy="132" r="4"/><circle cx="158" cy="132" r="4"/><circle cx="170" cy="80" r="4"/><circle cx="166" cy="95" r="4"/><circle cx="174" cy="95" r="4"/><circle cx="162" cy="110" r="4"/><circle cx="178" cy="110" r="4"/><circle cx="166" cy="125" r="4"/><circle cx="174" cy="125" r="4"/></g></svg>`
  },
  {
    id: 'goldensun',
    name: 'Golden Sun',
    category: 'abstract',
    price: 52,
    featured: false,
    desc: 'A golden sunburst with radiating rays. Warm, uplifting, and perfect above a doorway or altar.',
    art: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="300" fill="#ddd0b8"/><circle cx="150" cy="150" r="40" fill="none" stroke="#d4a418" stroke-width="2.5" stroke-dasharray="4 3"/><circle cx="150" cy="150" r="25" fill="#d4a418" fill-opacity="0.3" stroke="#b85c38" stroke-width="2" stroke-dasharray="3 3"/><g stroke="#b85c38" stroke-width="2" stroke-linecap="round"><line x1="150" y1="40" x2="150" y2="80" stroke-dasharray="4 4"/><line x1="150" y1="220" x2="150" y2="260" stroke-dasharray="4 4"/><line x1="40" y1="150" x2="80" y2="150" stroke-dasharray="4 4"/><line x1="220" y1="150" x2="260" y2="150" stroke-dasharray="4 4"/><line x1="72" y1="72" x2="100" y2="100" stroke-dasharray="4 4"/><line x1="200" y1="200" x2="228" y2="228" stroke-dasharray="4 4"/><line x1="72" y1="228" x2="100" y2="200" stroke-dasharray="4 4"/><line x1="200" y1="100" x2="228" y2="72" stroke-dasharray="4 4"/></g></svg>`
  },
  {
    id: 'moon',
    name: 'Moon & Stars',
    category: 'abstract',
    price: 58,
    featured: false,
    desc: 'Crescent moon and scattered stars stitched on deep navy cloth. A midnight piece for dreamers.',
    art: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="300" fill="#2c3442"/><circle cx="150" cy="150" r="55" fill="#f0e8dc"/><circle cx="180" cy="135" r="55" fill="#2c3442"/><g fill="#f0e8dc"><circle cx="70" cy="70" r="2"/><circle cx="230" cy="80" r="2.5"/><circle cx="90" cy="220" r="2"/><circle cx="220" cy="230" r="2"/><circle cx="60" cy="150" r="1.5"/><circle cx="250" cy="170" r="1.5"/></g></svg>`
  }
];