// Shared SVG illustrations, rendered once and reused with <use href="#id" />.
export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <symbol id="heroArt" viewBox="0 0 600 480">
          <path d="M140 150 C180 60 330 40 440 70 C540 95 600 170 590 260 C580 360 520 430 400 450 C270 470 110 450 70 360 C35 285 100 230 140 150 Z" fill="#ece6ff"/>
          {/* picture frame */}
          <line x1="210" y1="64" x2="235" y2="40" stroke="#4a5568" strokeWidth="2"/>
          <line x1="260" y1="64" x2="235" y2="40" stroke="#4a5568" strokeWidth="2"/>
          <circle cx="235" cy="40" r="4" fill="#2d3748"/>
          <rect x="150" y="64" width="170" height="110" fill="#3f3d56"/>
          <rect x="158" y="72" width="154" height="94" fill="#f1f1f8"/>
          <path d="M165 130 L192 104 L205 112 L226 88 L246 106 L262 96 L300 128 L280 140 L262 128 L246 140 L222 126 L200 144 L182 130 Z" fill="#6415ff"/>
          <path d="M192 104 L198 116 L205 112 M226 88 L230 104 L238 100 M262 96 L266 108" stroke="#fff" strokeWidth="3" fill="none"/>
          {/* coat rack */}
          <line x1="510" y1="70" x2="510" y2="420" stroke="#3f3d56" strokeWidth="6"/>
          <path d="M510 78 C530 50 560 60 548 86" stroke="#3f3d56" strokeWidth="5" fill="none"/>
          <path d="M510 78 C490 55 470 70 482 88" stroke="#3f3d56" strokeWidth="5" fill="none"/>
          <path d="M486 360 L534 360 L522 395 L498 395 Z" fill="none" stroke="#3f3d56" strokeWidth="4"/>
          <path d="M480 420 L510 395 L540 420" stroke="#3f3d56" strokeWidth="5" fill="none"/>
          {/* jacket */}
          <path d="M455 110 C460 95 490 90 505 98 L525 110 C548 125 556 170 552 210 L540 214 L534 160 L534 250 L460 250 L460 160 L452 214 L438 210 C434 170 440 128 455 110 Z" fill="#2f2e41"/>
          <circle cx="488" cy="92" r="26" fill="#6415ff"/>
          <circle cx="488" cy="98" r="15" fill="#2f2e41"/>
          <line x1="497" y1="120" x2="497" y2="250" stroke="#4a4867" strokeWidth="2"/>
          {/* monitor */}
          <path d="M335 196 L392 186 L392 248 L338 252 Z" fill="#3f3d56"/>
          <rect x="360" y="250" width="8" height="18" fill="#3f3d56"/>
          <rect x="348" y="266" width="32" height="5" fill="#3f3d56"/>
          {/* small plant on desk */}
          <path d="M420 262 L414 252 L420 254 L422 240 L428 252 L434 244 L432 262 Z" fill="#6415ff"/>
          <rect x="414" y="262" width="20" height="10" fill="#3f3d56"/>
          {/* desk */}
          <rect x="260" y="272" width="210" height="10" fill="#e2e8f0"/>
          <rect x="400" y="282" width="62" height="130" fill="#3f3d56"/>
          <line x1="404" y1="330" x2="458" y2="330" stroke="#575a89" strokeWidth="2"/>
          <line x1="404" y1="370" x2="458" y2="370" stroke="#575a89" strokeWidth="2"/>
          <rect x="380" y="282" width="6" height="130" fill="#cbd5e0"/>
          {/* chair */}
          <path d="M246 228 C240 260 244 300 262 312 L300 312 L300 300 L268 296 C258 280 256 250 262 228 Z" fill="#f1f1f1"/>
          <line x1="270" y1="312" x2="252" y2="420" stroke="#3f3d56" strokeWidth="4"/>
          <line x1="290" y1="312" x2="306" y2="420" stroke="#3f3d56" strokeWidth="4"/>
          <line x1="280" y1="312" x2="282" y2="400" stroke="#3f3d56" strokeWidth="4"/>
          {/* woman */}
          <path d="M268 222 C268 200 286 190 300 196 C322 206 324 262 316 300 L280 302 C270 280 266 250 268 222 Z" fill="#6415ff"/>
          <path d="M272 170 C268 140 300 128 316 146 C326 160 322 196 320 230 C306 236 284 236 274 228 C278 210 276 190 272 170 Z" fill="#a0616a"/>
          <path d="M272 170 C268 140 300 128 316 146 C326 160 326 196 324 224 C312 230 290 232 278 226 C282 206 280 188 272 170 Z" fill="#8b5a52"/>
          <path d="M310 230 C330 240 345 250 352 258 L346 264 C334 256 318 250 306 244 Z" fill="#6415ff"/>
          <path d="M296 298 L350 300 L352 380 L340 382 L332 318 L298 316 Z" fill="#2f2e41"/>
          <path d="M338 380 L356 380 L364 392 L340 394 Z" fill="#a0616a"/>
          {/* floor plant */}
          <rect x="136" y="372" width="34" height="48" fill="#3f3d56"/>
          <line x1="138" y1="384" x2="168" y2="384" stroke="#575a89" strokeWidth="2"/>
          <line x1="138" y1="396" x2="168" y2="396" stroke="#575a89" strokeWidth="2"/>
          <line x1="153" y1="372" x2="153" y2="300" stroke="#3f3d56" strokeWidth="3"/>
          <path d="M152 340 C130 300 90 296 70 308 C100 312 120 330 152 350 Z" fill="#6415ff"/>
          <path d="M154 330 C170 300 200 290 220 296 C196 304 178 320 156 344 Z" fill="#6415ff"/>
          <path d="M152 312 C140 290 140 270 152 252 C160 270 160 290 152 312 Z" fill="#6415ff"/>
          <line x1="40" y1="421" x2="560" y2="421" stroke="#e2e8f0" strokeWidth="2"/>
        </symbol>
    
        <symbol id="miniSite" viewBox="0 0 800 460">
          <rect width="800" height="460" fill="#ffffff"/>
          <rect x="28" y="26" width="24" height="24" fill="#6415ff"/>
          <text x="40" y="44" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="16" fill="#fff">T</text>
          <text x="62" y="44" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="17" fill="#243e63">Treact</text>
          <g fontFamily="Inter, sans-serif" fontWeight="600" fontSize="9" fill="#243e63">
            <text x="430" y="42">About</text><text x="480" y="42">Blog</text><text x="522" y="42">Pricing</text><text x="574" y="42">Contact Us</text><text x="660" y="42">Login</text>
          </g>
          <rect x="696" y="28" width="76" height="22" rx="11" fill="#6415ff"/>
          <text x="734" y="43" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="9" fill="#fff">Sign Up</text>
          <text x="28" y="132" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="25" fill="#243e63">Beautiful React</text>
          <text x="28" y="162" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="25" fill="#243e63">Templates <tspan fill="#6415ff">for you.</tspan></text>
          <g fontFamily="Inter, sans-serif" fontSize="9.5" fill="#4a5568">
            <text x="28" y="196">Our templates are easy to set up, understand and</text>
            <text x="28" y="211">customize. Fully modular components with a variety of</text>
            <text x="28" y="226">pages and components.</text>
          </g>
          <rect x="28" y="248" width="290" height="40" rx="20" fill="#fff" stroke="#e2e8f0" strokeWidth="2"/>
          <text x="48" y="272" fontFamily="Inter, sans-serif" fontSize="9.5" fill="#a0aec0">Your E-mail Address</text>
          <rect x="200" y="252" width="114" height="32" rx="16" fill="#6415ff"/>
          <text x="257" y="272" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="9.5" fill="#fff">Get Started</text>
          <text x="28" y="330" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="7" letterSpacing="1" fill="#a0aec0">OUR TRUSTED CUSTOMERS</text>
          <g fontWeight="700" fill="#a0aec0">
            <text x="28" y="356" fontFamily="Georgia, serif" fontSize="12" letterSpacing="1">NORTHWIND</text>
            <rect x="120" y="345" width="14" height="14" fill="#cbd5e0"/>
            <text x="142" y="356" fontFamily="Inter, sans-serif" fontStyle="italic" fontSize="11">Brightline</text>
            <rect x="210" y="344" width="58" height="16" fill="none" stroke="#a0aec0" strokeWidth="1.5"/>
            <text x="239" y="355" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="7">ATLAS CO.</text>
          </g>
          <use href="#heroArt" x="380" y="80" width="400" height="320"/>
        </symbol>
    
        <symbol id="valuesArt" viewBox="0 0 600 520">
          <path d="M90 230 C110 110 300 70 430 100 C560 130 600 250 570 350 C540 450 420 500 290 495 C150 490 70 360 90 230 Z" fill="#ece6ff"/>
          <ellipse cx="270" cy="490" rx="150" ry="18" fill="#e2e8f0"/>
          {/* leaves */}
          <path d="M470 70 C476 30 490 10 500 0 C506 30 500 55 486 74 Z" fill="#6415ff"/>
          <path d="M496 72 C520 50 545 45 560 48 C548 66 526 78 500 82 Z" fill="#6415ff"/>
          <ellipse cx="575" cy="125" rx="22" ry="10" fill="#6415ff"/>
          {/* tablet */}
          <rect x="350" y="70" width="230" height="300" rx="14" fill="#3f3d56"/>
          <circle cx="465" cy="88" r="5" fill="#fff"/>
          <circle cx="465" cy="352" r="9" fill="#fff"/>
          <rect x="375" y="160" width="42" height="56" rx="3" fill="#f1f1f8"/>
          <rect x="381" y="170" width="30" height="16" rx="2" fill="#8b5cf6"/>
          <rect x="388" y="196" width="18" height="4" fill="#6415ff"/>
          <path d="M422 188 L438 188" stroke="#fff" strokeWidth="3"/><path d="M434 183 L440 188 L434 193" fill="#fff"/>
          <rect x="444" y="160" width="42" height="56" rx="3" fill="#f1f1f8"/>
          <rect x="452" y="170" width="16" height="8" fill="#8b5cf6"/>
          <rect x="452" y="186" width="26" height="3" fill="#6415ff"/><rect x="452" y="194" width="26" height="3" fill="#6415ff"/>
          <path d="M490 182 L506 170 M490 194 L506 206" stroke="#fff" strokeWidth="3"/>
          <rect x="512" y="122" width="44" height="60" rx="3" fill="#f1f1f8"/>
          <rect x="518" y="130" width="32" height="12" fill="#8b5cf6"/><rect x="518" y="147" width="32" height="12" fill="#8b5cf6"/>
          <rect x="518" y="166" width="8" height="3" fill="#3f3d56"/><rect x="530" y="166" width="8" height="3" fill="#3f3d56"/><rect x="542" y="166" width="8" height="3" fill="#3f3d56"/>
          <rect x="512" y="200" width="44" height="58" rx="3" fill="#f1f1f8"/>
          <rect x="518" y="208" width="12" height="12" fill="#8b5cf6"/>
          <rect x="518" y="228" width="32" height="3" fill="#6415ff"/><rect x="518" y="236" width="32" height="3" fill="#6415ff"/><rect x="518" y="244" width="32" height="3" fill="#6415ff"/>
          {/* easel board */}
          <rect x="250" y="220" width="6" height="40" fill="#2f2e41"/>
          <rect x="244" y="256" width="18" height="6" fill="#2f2e41"/>
          <rect x="200" y="262" width="140" height="94" fill="#f7f7fb" stroke="#e2e8f0"/>
          <g fill="none" stroke="#3f3d56" strokeWidth="2">
            <rect x="214" y="290" width="20" height="38"/><path d="M216 296 L232 316 M232 296 L216 316"/>
            <path d="M240 308 L254 308 M250 304 L254 308 L250 312"/>
            <rect x="260" y="290" width="20" height="38"/><path d="M262 296 L278 310 M278 296 L262 310"/><rect x="264" y="314" width="12" height="4"/>
            <path d="M286 302 L296 296 M286 316 L296 322"/>
            <rect x="302" y="272" width="22" height="32"/><rect x="306" y="278" width="14" height="6"/><rect x="306" y="290" width="14" height="6"/>
            <rect x="302" y="312" width="22" height="34"/><rect x="306" y="318" width="6" height="6"/><path d="M306 330 L320 330 M306 336 L320 336"/>
          </g>
          {/* stool */}
          <rect x="226" y="372" width="96" height="8" fill="#3f3d56"/>
          <path d="M236 380 L226 480 M312 380 L322 480 M274 380 L274 470" stroke="#3f3d56" strokeWidth="5"/>
          <line x1="232" y1="430" x2="316" y2="430" stroke="#3f3d56" strokeWidth="4"/>
          {/* woman */}
          <path d="M150 220 C140 190 150 165 172 165 C196 166 202 190 196 214 C194 240 186 270 176 290 L150 286 C146 260 152 240 150 220 Z" fill="#2f2e41"/>
          <path d="M186 196 C190 196 192 204 188 210 Z" fill="#a0616a"/>
          <path d="M152 240 C160 226 186 226 194 244 C200 270 196 300 190 320 L156 320 C150 300 146 268 152 240 Z" fill="#6415ff"/>
          <path d="M190 260 C204 284 214 296 222 300 L218 308 C204 300 192 290 182 276 Z" fill="#6415ff"/>
          <path d="M156 318 L190 318 L184 440 L174 440 L172 340 L170 440 L160 440 Z" fill="#2f2e41"/>
          <path d="M150 440 L178 440 L176 452 L150 452 Z" fill="#2f2e41"/>
          <path d="M168 444 L192 444 L192 454 L168 454 Z" fill="#2f2e41"/>
          <circle cx="224" cy="304" r="5" fill="#a0616a"/>
        </symbol>
      </defs>
    </svg>
  );
}
