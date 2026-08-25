import { trigger, transition, style, animate, query, group } from '@angular/animations';

export const routeAnimations = trigger('routeAnimations', [
  transition('* <=> *', [
    // Ensure the exiting and entering pages overlap properly during the animation
    query(':enter, :leave', [
      style({
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        opacity: 0,
      })
    ], { optional: true }),
    
    // The exiting page starts with full opacity
    query(':leave', [
      style({ opacity: 1 })
    ], { optional: true }),

    // The entering page starts slightly below and transparent
    query(':enter', [
      style({ transform: 'translateY(15px)', opacity: 0 })
    ], { optional: true }),

    // Group ensures both enter and leave animations happen in parallel
    group([
      // Animate the exiting page to fade out
      query(':leave', [
        animate('300ms ease-in-out', style({ opacity: 0 }))
      ], { optional: true }),
      
      // Animate the entering page to slide up and fade in
      query(':enter', [
        animate('400ms ease-out', style({ transform: 'translateY(0)', opacity: 1 }))
      ], { optional: true })
    ])
  ])
]);
