"use client"
import { HeroParallax } from "@/components/ui/hero-parallax";
import MobileHeroSectionLight from "@/components/ui/mobile-hero";
import Services from "@/sections/services";
import { useIsMounted } from "@/hooks/useIsMounted";

export default function Home() {
  const isMounted = useIsMounted();
  const items = [
    {
      title: "𝗧𝗵𝗲 𝗟𝗲𝗴𝗮𝗰𝘆 𝗼𝗳 𝗥𝗲𝘀𝘂𝗿𝗿𝗲𝗰𝘁𝗶𝗼𝗻 𝗣𝗼𝘄𝗲𝗿",
      link: "https://www.facebook.com/share/p/18MDpQXBb8/",
      thumbnail: "/images/1.jpg",
    },
    {
      title: "𝗘𝘃𝗲𝗿𝘆 𝗖𝗵𝗼𝗶𝗰𝗲 𝗖𝗼𝘂𝗻𝘁𝘀.",
      link: "https://www.facebook.com/share/p/12LDZE18KHM/",
      thumbnail: "/images/2.jpg",
    },
    {
      title: "𝗚𝗼𝗱 𝘄𝗼𝗻𝘁 𝗺𝗼𝘃𝗲 𝘁𝗵𝗿𝗼𝘂𝗴𝗵 𝗮 𝗵𝗲𝗮𝗿𝘁 𝘁𝗵𝗮𝘁 𝗶𝘀𝗻𝘁 𝗳𝘂𝗹𝗹𝘆 𝗛𝗶𝘀.",
      link: "https://www.facebook.com/share/p/1HhhvxBCpt/",
      thumbnail: "/images/3.jpg",
    },
    {
      title: "𝗝𝗲𝘀𝘂𝘀 𝗗𝗶𝗲𝗱 𝗳𝗼𝗿 𝗨𝘀—𝗡𝗼𝘄, 𝗟𝗲𝘁𝘀 𝗟𝗶𝘃𝗲 𝗳𝗼𝗿 𝗛𝗶𝗺!",
      link: "https://www.facebook.com/share/p/12KbcuDG1Ld/",
      thumbnail: "/images/4.jpg",
    },
    {
      title: "𝗧𝗵𝗲 𝗟𝗲𝗴𝗮𝗰𝘆 𝗼𝗳 𝗔𝘂𝘁𝗵𝗼𝗿𝗶𝘁𝘆 𝗶𝗻 𝗖𝗵𝗿𝗶𝘀𝘁 ",
      link: "https://www.facebook.com/share/p/1BS1QPy8aY/",
      thumbnail: "/images/5.jpg",
    },
    {
      title: "𝗧𝗿𝘂𝗲 𝘂𝗻𝗶𝘁𝘆 𝗶𝘀 𝗯𝘂𝗶𝗹𝘁 𝘄𝗵𝗲𝗻 𝘄𝗲 𝗰𝗵𝗼𝗼𝘀𝗲 𝘁𝗼 𝗯𝗿𝗲𝗮𝗸 𝗱𝗼𝘄𝗻 𝘁𝗵𝗲 𝘄𝗮𝗹𝗹𝘀 𝘁𝗵𝗮𝘁 𝗱𝗶𝘃𝗶𝗱𝗲 𝘂𝘀.",
      link: "https://www.facebook.com/share/p/191VoKoYkZ/",
      thumbnail: "/images/6.jpg",
    },
    {
      title: "𝗧𝗿𝘂𝗲 𝘄𝗼𝗿𝘀𝗵𝗶𝗽 𝗶𝘀 𝗺𝗼𝗿𝗲 𝘁𝗵𝗮𝗻 𝗮 𝘀𝗼𝗻𝗴, 𝗶𝘁𝘀 𝗮 𝗹𝗶𝗳𝗲 𝗳𝘂𝗹𝗹𝘆 𝘀𝘂𝗿𝗿𝗲𝗻𝗱𝗲𝗿𝗲𝗱 𝘁𝗼 𝗛𝗶𝗺",
      link: "https://www.facebook.com/share/p/1UpHsm2eTo/",
      thumbnail: "/images/7.jpg",
    },
    {
      title: "𝗙𝗶𝗿𝗺 𝗶𝗻 𝗙𝗮𝗶𝘁𝗵, 𝗥𝗼𝗼𝘁𝗲𝗱 𝗶𝗻 𝗖𝗵𝗿𝗶𝘀𝘁",
      link: "https://www.facebook.com/share/p/16GmAHKag6/",
      thumbnail: "/images/8.jpg",
    },
    {
      title: "The Story of Jesus feeding the 5,000",
      link: "https://www.facebook.com/share/p/169p6eXiJT/",
      thumbnail: "/images/9.jpg",
    },
    {
      title: "In Christ we are called to share our faith effectively",
      link: "https://www.facebook.com/share/p/16nMZaTRvW/",
      thumbnail: "/images/10.jpg",
    },
    {
      title: "𝗧𝗵𝗲 𝗟𝗲𝗴𝗮𝗰𝘆 𝗼𝗳 𝗥𝗲𝘀𝘂𝗿𝗿𝗲𝗰𝘁𝗶𝗼𝗻 𝗣𝗼𝘄𝗲𝗿",
      link: "https://www.facebook.com/share/p/18MDpQXBb8/",
      thumbnail: "/images/1.jpg",
    },
    {
      title: "𝗘𝘃𝗲𝗿𝘆 𝗖𝗵𝗼𝗶𝗰𝗲 𝗖𝗼𝘂𝗻𝘁𝘀.",
      link: "https://www.facebook.com/share/p/12LDZE18KHM/",
      thumbnail: "/images/2.jpg",
    },
    {
      title: "𝗚𝗼𝗱 𝘄𝗼𝗻𝘁 𝗺𝗼𝘃𝗲 𝘁𝗵𝗿𝗼𝘂𝗴𝗵 𝗮 𝗵𝗲𝗮𝗿𝘁 𝘁𝗵𝗮𝘁 𝗶𝘀𝗻𝘁 𝗳𝘂𝗹𝗹𝘆 𝗛𝗶𝘀.",
      link: "https://www.facebook.com/share/p/1HhhvxBCpt/",
      thumbnail: "/images/3.jpg",
    },
    {
      title: "𝗝𝗲𝘀𝘂𝘀 𝗗𝗶𝗲𝗱 𝗳𝗼𝗿 𝗨𝘀—𝗡𝗼𝘄, 𝗟𝗲𝘁𝘀 𝗟𝗶𝘃𝗲 𝗳𝗼𝗿 𝗛𝗶𝗺!",
      link: "https://www.facebook.com/share/p/12KbcuDG1Ld/",
      thumbnail: "/images/4.jpg",
    },
    {
      title: "𝗧𝗵𝗲 𝗟𝗲𝗴𝗮𝗰𝘆 𝗼𝗳 𝗔𝘂𝘁𝗵𝗼𝗿𝗶𝘁𝘆 𝗶𝗻 𝗖𝗵𝗿𝗶𝘀𝘁 ",
      link: "https://www.facebook.com/share/p/1BS1QPy8aY/",
      thumbnail: "/images/5.jpg",
    },
    {
      title: "𝗧𝗿𝘂𝗲 𝘂𝗻𝗶𝘁𝘆 𝗶𝘀 𝗯𝘂𝗶𝗹𝘁 𝘄𝗵𝗲𝗻 𝘄𝗲 𝗰𝗵𝗼𝗼𝘀𝗲 𝘁𝗼 𝗯𝗿𝗲𝗮𝗸 𝗱𝗼𝘄𝗻 𝘁𝗵𝗲 𝘄𝗮𝗹𝗹𝘀 𝘁𝗵𝗮𝘁 𝗱𝗶𝘃𝗶𝗱𝗲 𝘂𝘀.",
      link: "https://www.facebook.com/share/p/191VoKoYkZ/",
      thumbnail: "/images/6.jpg",
    },
    {
      title: "𝗧𝗿𝘂𝗲 𝘄𝗼𝗿𝘀𝗵𝗶𝗽 𝗶𝘀 𝗺𝗼𝗿𝗲 𝘁𝗵𝗮𝗻 𝗮 𝘀𝗼𝗻𝗴, 𝗶𝘁𝘀 𝗮 𝗹𝗶𝗳𝗲 𝗳𝘂𝗹𝗹𝘆 𝘀𝘂𝗿𝗿𝗲𝗻𝗱𝗲𝗿𝗲𝗱 𝘁𝗼 𝗛𝗶𝗺",
      link: "https://www.facebook.com/share/p/1UpHsm2eTo/",
      thumbnail: "/images/7.jpg",
    },
    {
      title: "𝗙𝗶𝗿𝗺 𝗶𝗻 𝗙𝗮𝗶𝘁𝗵, 𝗥𝗼𝗼𝘁𝗲𝗱 𝗶𝗻 𝗖𝗵𝗿𝗶𝘀𝘁",
      link: "https://www.facebook.com/share/p/16GmAHKag6/",
      thumbnail: "/images/8.jpg",
    },
    {
      title: "The Story of Jesus feeding the 5,000",
      link: "https://www.facebook.com/share/p/169p6eXiJT/",
      thumbnail: "/images/9.jpg",
    },
    {
      title: "In Christ we are called to share our faith effectively",
      link: "https://www.facebook.com/share/p/16nMZaTRvW/",
      thumbnail: "/images/10.jpg",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      {isMounted && (
        <>
          {isMounted && <MobileHeroSectionLight />}
          <HeroParallax products={items} />
        </>
      )}
      <Services />
    </div>
  );
}
