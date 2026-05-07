import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-duck-hero',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure class="duck" [class.duck--listening]="listening">
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="bodyGrad" cx="35%" cy="35%" r="80%">
            <stop offset="0%" stop-color="#fde68a"/>
            <stop offset="55%" stop-color="#f4c01f"/>
            <stop offset="100%" stop-color="#c79307"/>
          </radialGradient>
          <radialGradient id="headGrad" cx="40%" cy="35%" r="75%">
            <stop offset="0%" stop-color="#fef3c7"/>
            <stop offset="60%" stop-color="#f4c01f"/>
            <stop offset="100%" stop-color="#b8830a"/>
          </radialGradient>
          <linearGradient id="beakGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fb923c"/>
            <stop offset="100%" stop-color="#c2410c"/>
          </linearGradient>
          <radialGradient id="waterGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#bae6fd" stop-opacity="0.6"/>
            <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0.05"/>
          </radialGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
            <feOffset dx="0" dy="4" result="offset"/>
            <feComponentTransfer><feFuncA type="linear" slope="0.3"/></feComponentTransfer>
            <feMerge>
              <feMergeNode/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <!-- Water reflection / pond -->
        <ellipse class="pond" cx="100" cy="170" rx="65" ry="8" fill="url(#waterGrad)"/>
        <ellipse class="ripple ripple--1" cx="100" cy="170" rx="40" ry="3" fill="none" stroke="#7c5cff" stroke-width="0.8" opacity="0"/>
        <ellipse class="ripple ripple--2" cx="100" cy="170" rx="40" ry="3" fill="none" stroke="#7c5cff" stroke-width="0.8" opacity="0"/>

        <!-- Body -->
        <g filter="url(#softShadow)">
          <ellipse cx="105" cy="120" rx="58" ry="42" fill="url(#bodyGrad)"/>
          <!-- Tail -->
          <path d="M 155 105 Q 175 100 168 118 Q 160 115 155 115 Z" fill="#c79307"/>

          <!-- Wing -->
          <path class="wing"
                d="M 95 110 Q 130 95 142 125 Q 138 145 110 142 Q 90 138 95 110 Z"
                fill="#e0a814" stroke="#a87b07" stroke-width="1"/>
          <!-- Wing detail lines -->
          <path d="M 105 118 Q 125 115 135 130" stroke="#a87b07" stroke-width="0.8" fill="none" opacity="0.5"/>
          <path d="M 105 125 Q 125 122 132 137" stroke="#a87b07" stroke-width="0.8" fill="none" opacity="0.5"/>

          <!-- Head -->
          <circle cx="78" cy="70" r="34" fill="url(#headGrad)"/>
          <!-- Cheek blush -->
          <ellipse cx="62" cy="80" rx="6" ry="3" fill="#f97316" opacity="0.25"/>

          <!-- Eye socket -->
          <circle cx="68" cy="62" r="6.5" fill="#fef3c7"/>
          <!-- Eye -->
          <circle class="eye" cx="67" cy="63" r="4.5" fill="#1c1916"/>
          <circle cx="65.5" cy="61.5" r="1.5" fill="#fff"/>
          <circle cx="68.5" cy="64" r="0.6" fill="#fff" opacity="0.7"/>

          <!-- Beak (upper) -->
          <path d="M 50 64 Q 30 62 28 70 Q 32 73 50 71 Z" fill="url(#beakGrad)" stroke="#9a3412" stroke-width="0.6"/>
          <!-- Beak (lower) -->
          <path d="M 50 71 Q 35 73 32 76 Q 40 79 50 76 Z" fill="#c2410c" stroke="#9a3412" stroke-width="0.6"/>
          <!-- Nostril -->
          <ellipse cx="36" cy="68" rx="0.8" ry="0.5" fill="#7c2d12"/>
        </g>

        <!-- Listening indicator: thought dots -->
        <g class="thoughts" opacity="0">
          <circle cx="135" cy="50" r="2" fill="#7c5cff" class="thought thought--1"/>
          <circle cx="148" cy="38" r="3" fill="#7c5cff" class="thought thought--2"/>
          <circle cx="165" cy="22" r="5" fill="#7c5cff" opacity="0.6" class="thought thought--3"/>
        </g>
      </svg>
    </figure>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }

    .duck {
      width: 100%;
      max-width: 280px;
      margin: 0 auto;
      transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .duck svg {
      width: 100%;
      height: auto;
      display: block;
    }

    .pond {
      transform-origin: 100px 170px;
      animation: breathe 4s ease-in-out infinite;
    }

    @keyframes breathe {
      0%, 100% { transform: scaleX(1); opacity: 0.5; }
      50% { transform: scaleX(1.05); opacity: 0.7; }
    }

    /* Default subtle bob */
    .duck svg > g[filter] {
      animation: float 5s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-3px); }
    }

    .eye {
      transform-origin: 67px 63px;
      animation: blink 6s infinite;
    }

    @keyframes blink {
      0%, 92%, 96%, 100% { transform: scaleY(1); }
      94% { transform: scaleY(0.1); }
    }

    /* Listening state: ripples + thought bubbles + slight tilt */
    .duck--listening svg > g[filter] {
      animation: floatActive 2.5s ease-in-out infinite;
    }

    @keyframes floatActive {
      0%, 100% { transform: translateY(0) rotate(-1deg); }
      50% { transform: translateY(-5px) rotate(1deg); }
    }

    .duck--listening .thoughts {
      animation: showThoughts 0.4s ease forwards;
    }

    @keyframes showThoughts {
      to { opacity: 1; }
    }

    .duck--listening .thought--1 {
      animation: rise 2s ease-in-out infinite;
    }
    .duck--listening .thought--2 {
      animation: rise 2s ease-in-out infinite 0.3s;
    }
    .duck--listening .thought--3 {
      animation: rise 2s ease-in-out infinite 0.6s;
    }

    @keyframes rise {
      0%, 100% { transform: translateY(0); opacity: 0.3; }
      50% { transform: translateY(-4px); opacity: 1; }
    }

    .duck--listening .ripple--1 {
      animation: ripple 2.4s ease-out infinite;
    }
    .duck--listening .ripple--2 {
      animation: ripple 2.4s ease-out infinite 1.2s;
    }

    @keyframes ripple {
      0% { transform: scale(0.4); opacity: 0.8; }
      100% { transform: scale(1.6); opacity: 0; }
    }

    .ripple {
      transform-origin: 100px 170px;
    }
  `]
})
export class DuckHeroComponent {
  @Input() listening = false;
}
