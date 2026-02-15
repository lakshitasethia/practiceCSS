import { useGSAP } from "@gsap/react";
import { flavorlists } from "../constants";
import gsap from "gsap";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

const FlavourSlider = () => {
  const sliderRef = useRef();
  const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });
  useGSAP(() => {
    if (!isTablet) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".flavor-section",
          start: "top 2%",
          end: () =>
            `+=${sliderRef.current.scrollWidth - window.innerWidth + 1200}px`,
          scrub: true,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      tl.to(".flavor-section", {
        x: () => -(sliderRef.current.scrollWidth - window.innerWidth + 1200),
        ease: "power1.inOut",
      });
    }

    const titleTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top top",
        end: () =>
          `+=${sliderRef.current.scrollWidth - window.innerWidth + 1200}px`,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    titleTl
      .to(".first-test-split", {
        xPercent: -100,
        ease: "power1.inOut",
      })
      .to(
        ".flavor-text-scroll",
        {
          xPercent: -80,
          ease: "power1.inOut",
        },
        "<",
      )
      .to(
        ".second-test-split",
        {
          xPercent: -60,
          ease: "power1.inOut",
        },
        "<",
      );
  });
  return (
    <div ref={sliderRef} className="slider-wrapper">
      <div className="flavors">
        {flavorlists.map((flavor) => (
          <div
            key={flavor.name}
            className={`relative z-30 lg:w-[50vw] w-96 l:h-[70vh] md:w-[90vw] md:h-[50vh] h-80 flex-none ${flavor.rotation}`}
          >
            <img
              src={`/images/${flavor.color}-bg.svg`}
              alt={flavor.name}
              className="absolute bottom-0"
              loading="lazy"
              decoding="async"
            />
            <img
              src={`/images/${flavor.color}-drink.webp`}
              alt={flavor.name}
              className="drinks"
              loading="lazy"
              decoding="async"
            />
            <img
              src={`/images/${flavor.color}-elements.webp`}
              alt={flavor.name}
              className="elements"
              loading="lazy"
              decoding="async"
            />
            <h1 className={flavor.rotation}>{flavor.name}</h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlavourSlider;
