 

 

import {  

 

  Component,  

 

  OnInit,  

 

  AfterViewInit,  

 

  ViewEncapsulation  

 

} from '@angular/core';  

 

  

 

import { Title } from '@angular/platform-browser';  

 

import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';  

 

  

 

import gsap from 'gsap';  

 

import { ScrollTrigger } from 'gsap/ScrollTrigger';  

 

  

 

gsap.registerPlugin(ScrollTrigger);  

 

  

 

@Component({  

 

  selector: 'app-about-page',  

 

  standalone: true,  

 

  imports: [SiteFooterComponent],  

 

  templateUrl: './about.page.html',  

 

  styleUrl: './about.page.css',  

 

  encapsulation: ViewEncapsulation.None,  

 

})  

 

export class AboutPage implements OnInit, AfterViewInit {  

 

  

 

  constructor(private readonly title: Title) {}  

 

  

 

  ngOnInit(): void {  

 

    this.title.setTitle('About Us');  

 

  }  

 

  

 

  ngAfterViewInit(): void {  

 

    this.initAnimations();  

 

  }  

 

  

 

  private initAnimations(): void {  

 

  

 

    const sections = gsap.utils.toArray<HTMLElement>('.flow-section');  

 

    const triggers: ScrollTrigger[] = [];  

 

  

 

    /* =====================================================  

 

       🔥 1. FLOWART ROTATION + STACK TRANSITION  

 

    ====================================================== */  

 

    sections.forEach((section, i) => {  

 

  

 

      const inner = section.querySelector<HTMLElement>('.flow-inner');  

 

      if (!inner) return;  

 

  

 

      // Stack order  

 

      gsap.set(section, { zIndex: i + 1 });  

 

  

 

      /* ✅ ROTATION ENTRY (FlowArt style) */  

 

      if (i > 0) {  

 

        gsap.set(inner, {  

 

          rotation: 30,  

 

          transformOrigin: 'bottom left'  

 

        });  

 

  

 

        const tween = gsap.to(inner, {  

 

          rotation: 0,  

 

          ease: 'none',  

 

          scrollTrigger: {  

 

            trigger: section,  

 

            start: 'top bottom',  

 

            end: 'top 25%',  

 

            scrub: true,  

 

          }  

 

        });  

 

  

 

        if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);  

 

      }  

 

  

 

      /* ✅ PIN SECTION (stacking effect) */  

 

      if (i < sections.length - 1) {  

 

        const pin = ScrollTrigger.create({  

 

          trigger: section,  

 

          start: 'bottom bottom',  

 

          end: 'bottom top',  

 

          pin: true,  

 

          pinSpacing: false  

 

        });  

 

  

 

        triggers.push(pin);  

 

      }  

 

  

 

    });  

 

  

 

  

 

    /* =====================================================  

 

       ✅ 2. YOUR ORIGINAL CONTENT ANIMATIONS  

 

    ====================================================== */  

 

    sections.forEach((section) => {  

 

  

 

      // Heading  

 

      gsap.from(section.querySelector('.flow-heading'), {  

 

        scrollTrigger: {  

 

          trigger: section,  

 

          start: 'top 80%',  

 

        },  

 

        y: 80,  

 

        opacity: 0,  

 

        duration: 1,  

 

        ease: 'power3.out'  

 

      });  

 

  

 

      // Text  

 

      gsap.from(section.querySelector('.flow-text'), {  

 

        scrollTrigger: {  

 

          trigger: section,  

 

          start: 'top 80%',  

 

        },  

 

        y: 40,  

 

        opacity: 0,  

 

        delay: 0.2,  

 

        duration: 0.8,  

 

        ease: 'power2.out'  

 

      });  

 

  

 

      // Divider lines  

 

      gsap.from(section.querySelectorAll('hr'), {  

 

        scrollTrigger: {  

 

          trigger: section,  

 

          start: 'top 85%',  

 

        },  

 

        scaleX: 0,  

 

        transformOrigin: 'left',  

 

        duration: 0.8,  

 

        stagger: 0.2,  

 

        ease: 'power2.out'  

 

      });  

 

  

 

      // Cards animation  

 

      gsap.from(section.querySelectorAll('.flow-grid > div'), {  

 

        scrollTrigger: {  

 

          trigger: section,  

 

          start: 'top 75%',  

 

        },  

 

        y: 60,  

 

        opacity: 0,  

 

        duration: 0.8,  

 

        stagger: 0.2,  

 

        ease: 'power3.out'  

 

      });  

 

  

 

    });  

 

  

 

    ScrollTrigger.refresh();  

 

  }  

 

  

 

}  

 

 

 