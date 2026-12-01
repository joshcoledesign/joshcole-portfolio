import type {Metadata} from 'next';
import {OpenExperimentFrame} from '@/components/open-experiment-frame';
import {PremiseWorldGallery} from '@/components/premise-world-gallery';

export const metadata:Metadata={title:'Premise — Josh Cole',description:'Author structured worlds, then test what real-time AI models preserve. Explore selected worlds from the authoring experiment.',alternates:{canonical:'/experiments/premise'},openGraph:{images:['/portfolio/open-projects/premise-preview.webp']}};

export default function PremisePage(){
  return <OpenExperimentFrame accent="#cfdf8b"><main className="portfolio-page-content">
    <header className="py-12 md:py-20"><p className="mb-8 font-mono text-xs tracking-[.14em] text-[#cfdf8b]">OPEN EXPERIMENT / WORLD AUTHORING</p><h1 className="text-[clamp(68px,14vw,210px)] leading-[.85] tracking-[-.07em]">Premise<span className="text-[#cfdf8b]">.</span></h1><div className="mt-10 grid gap-7 md:grid-cols-2"><h2 data-story-intro className="text-3xl leading-tight tracking-tight sm:text-5xl">Author a world.<br /><span className="text-[#cfdf8b]">Test what stays.</span></h2><p className="max-w-xl text-base leading-7 text-[#b3bcb0]">Premise turns a creative idea into a reusable world package: a scene, subjects, rules, controls and visual references. I use those materials to test what real-time AI models preserve, change or lose.</p></div><p className="mt-10 border-l-2 border-[#cfdf8b] pl-5 font-mono text-xs leading-7 text-[#cfdf8b]">SENTENCE → SCENE + SUBJECTS + LAWS → FIRST FRAME + OPENING</p><p className="mt-7 max-w-2xl text-base leading-7 text-[#b3bcb0]">The 15-second opening is an authored sequence plan, not generated footage. In a separate lighthouse test, I gave the Odyssey-3 Flash research preview a first frame and a short brief, not the full world rules. I could steer the keeper, but inputs had a noticeable delay.</p></header>
    <PremiseWorldGallery />
  </main></OpenExperimentFrame>;
}
