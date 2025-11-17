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
    }

    _initScrollAnimation() {
        // this._globalPin();
        this._shutterAnimation();
    }

    // _globalPin() {
    //     const trigger = ScrollTrigger.create({
    //         trigger: this.globalContainer,
    //         start: "top top",
    //         end: "+=" + window.innerHeight*this.scrollDuration + "px",
    //         pin: true,
    //         pinSpacing: true,
    //         markers: true,
    //     });
    // }


    // _initglobalTimeline() {
    //     const globalTimeline = gsap.timeline({
    //         scrollTrigger: {
    //             trigger: this.globalContainer,
    //             start: "top top",
    //             end: "+=" + window.innerHeight*this.scrollDuration + "px",
    //             scrub: 1,
    //             pin: true,
    //             markers: true,
    //             pinSpacing: "100vh",
    //             snap: 1 / (this.scrollDuration - 1),
    //         }
            
    //     })
    // }








    // _initPhaseAnimation(){
    //     const trigger = ScrollTrigger.create({
    //         trigger: this.globalContainer,
    //         start: "top top",
    //         end: `+=100vh`,
    //         onUpdate: (self) => this._phaseUpdateAnimation(self)
    //     });
    // }

    // _phaseUpdateAnimation(self){
    //     const progress = self.progress;

    //     //Rendre ça dynamique
        
    //     if(progress >= 0.25 && this.currentPhase === 0){
    //         this.transitionToPhase1();
    //     }
    //     if(progress >= 0.5 && this.currentPhase === 1){
    //         this.transitionToPhase2();
    //     }
    //     if(progress >= 0.75 && this.currentPhase === 2){
    //         this.transitionToPhase3();
    //     }
    //     if(progress >= 1 && this.currentPhase === 3){
    //         this.transitionToPhase4();
    //     }

    // }

    // transitionToPhase1() {
    //     gsap.to(this.images[1], {
    //         clipPath: "inset(0% 0 0 0)",
    //         duration: 1,
    //         ease: "none",
    //     })
    // }



    _shutterAnimation() {
        const imagesWithoutFirst = this.images.slice(1);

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

        imagesWithoutFirst.forEach((currentImage, index) => {
            globalTimeline.to(currentImage, {
                clipPath: "inset(0% 0 0 0)",
            });
        });
    }
}