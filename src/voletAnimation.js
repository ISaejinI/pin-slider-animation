import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

export default class VoletAnimation {
    constructor() {
        this.globalContainer = document.getElementById('animateContainer');
        this.images = gsap.utils.toArray('.voletImage');
        this.firstImage = this.images[0];
        this.titles = gsap.utils.toArray('.title');
        this.firstTitle = this.titles[0];
        this.descriptions = gsap.utils.toArray('.desc');
        this.firstDescription = this.descriptions[0];
        this.miniatures = gsap.utils.toArray('.miniature');
        this.firstMiniature = this.miniatures[0];
        this.counterNumbers = gsap.utils.toArray('.number');

        this.scrollDuration = this.images.length;
        console.log(this.scrollDuration);

        this._init();
    }

    _init() {
        gsap.registerPlugin(ScrollTrigger, SplitText);

        this._setupFirstSlide();
        this._initScrollAnimation();

    }

    _setupFirstSlide() {
        gsap.set(this.images, { clipPath: "inset(100% 0 0 0)" });
        gsap.set(this.firstImage, { clipPath: "none" });
        gsap.set(this.titles.slice(1), { opacity: 0 });
        gsap.set(this.descriptions.slice(1), { opacity: 0 });
        gsap.set(this.miniatures.slice(1), { clipPath: "inset(100% 0 0 0)" });
    }

    _initScrollAnimation() {
        this._globalTimeline();
        this._shutterAnimation();
    }

    _globalTimeline() {
        const globalTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: this.globalContainer,
                start: "top top",
                end: "+=" + window.innerHeight*this.scrollDuration + "px",
                scrub: 1,
                pin: true,
                markers: true,
                snap: 1 / (this.scrollDuration - 1),
            }
        });
        this.globalTimeline = globalTimeline;
    }

    _shutterAnimation() {
        const imagesWithoutFirst = this.images.slice(1);

        imagesWithoutFirst.forEach((currentImage, index) => {
            const startSlide = this.globalTimeline.duration();
            const triggerMoment = startSlide + 0.25;

            this.globalTimeline.to(currentImage, {
                clipPath: "inset(0% 0 0 0)",
                duration: 1,
                ease: "none",
            });

            const prevTitle = this.titles[index];
            const currTitle = this.titles[index + 1];

            const prevDesc = this.descriptions[index];
            const currDesc = this.descriptions[index + 1];

            const currMiniature = this.miniatures[index + 1];

            this.globalTimeline.to([prevTitle, prevDesc], {
                opacity: 0,
                duration: 0.5,
            }, triggerMoment);

            this.globalTimeline.to([currTitle, currDesc], {
                opacity: 1,
                duration: 0.5,
            }, triggerMoment);

            this.globalTimeline.to(currMiniature, {
                clipPath: "inset(0% 0 0 0)",
                duration: 0.5,
                ease: "none",
            }, triggerMoment);
        });
    }
}