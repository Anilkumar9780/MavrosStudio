'use client'

import { Button } from "@/components/ui/button"
import BrainImage from "../assets/93b082d9b0ae6950f4b0e2e398b93bef649fb437.png"
import TopImage from "../assets/dd0e2f7293db6cd160c50b6100a11c826b28958c.png"
import TopBgImage from "../assets/top-image.png"
import SectionImage from '../assets/section-image.png'
import Rectangle from '../assets/Rectangle.png'
import MavrosLogo from '../assets/MAVROS.png'
import Instagram from "../assets/Instagram.png"
import Linkedin from "../assets/Linkedin.png"
import Fackbook from "../assets/Fackbook.png"
import ChevronRight from "../assets/ChevronRight.png"
import ButtonHover from '../assets/button-h.png'
import BlackArrow from "../assets/black-arrow-left.png"
import WhiteArrow from "../assets/gary-arrow-left.png"
import Dot from "../assets/dot.png"
import MavrosStudio from "../assets/mavros-studio.png"
import Webuildfast from "../assets/We build fast,.png"
import Smartandbold from "../assets/smart, and bold..png"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import UIUX from "../assets/971b72ca9ffe0ed7fbfd9f402c63b06e96a0112e.png"
import WEBAPPDEVELOPMENT from "../assets/be9220a4f4276200448b7d576f7eca3a3dfd2ba3.png"
import CUSTOMERP from "../assets/56cb261183b8062bbdfbdb66a69721d6e0d78001.png"
import SEO from "../assets/93e04cf840638e16fe21e9585e7038abc96bebc5.png"
// import { ArrowRight, ChevronRight } from "lucide-react"

const projects = [
  "CRM System",
  "Trading Central Core",
  "Agro Hansen",
  "Inventory System",
  "Clothing Site",
  "Sports Equipment"
];

const services = [
  {
    id: 1,
    title: "UI/UX",
    subtitle: "UI/UX",
    description: "We build custom ERP systems that actually help you work better not harder. Modular, modern, and made for your flow.",
    icon: (
      <div className="w-60 h-60 mb-0">
        <Image src={UIUX} alt="UI/UX Icon" className="w-full h-full object-contain" />
      </div>
    ),
  },
  {
    id: 2,
    title: "WEB",
    subtitle: "WEB/APP DEVELOPMENT",
    description: "Clean code. Sharp design. From landing pages to full platforms we build it all.",
    icon: (
      <div className="w-60 h-60 mb-0 lex flex-col items-start justify-start">
        <Image src={WEBAPPDEVELOPMENT} alt="Web/App Development Icon" className="w-full h-full object-contain" />
      </div>
    ),
  },
  {
    id: 3,
    title: "ERP",
    subtitle: "CUSTOM ERP",
    description: "We build custom ERP systems that actually help you work better not harder. Modular, modern, and made for your flow.",
    icon: (
      <div className="w-60 h-60 mb-0">
        <Image src={CUSTOMERP} alt="Custom ERP Icon" className="w-full h-full object-contain" />
      </div>
    ),
  },
  {
    id: 4,
    title: "SEO",
    subtitle: "SEO",
    description: "No keyword stuffing. We do real SEO fast-loading sites, smart structure, and top rankings that last.",
    icon: (
      <div className="w-60 h-60 mb-0">
        <Image src={SEO} alt="SEO Icon" className="w-full h-full object-contain" />
      </div>
    ),
  },
]



// export default function Home() {
//   return (
//     <div className="min-h-screen bg-none text-foreground overflow-hidden">
// <section className="relative min-h-screen bg-card text-card-foreground w-full">
//   <div className="absolute top-0 left-0 w-full h-30 bg-cover bg-center bg-no-repeat z-10 px-8 flex justify-center items-center"
//     style={{ backgroundImage: `url(${TopBgImage?.src})` }}>
//     <Image
//       src={TopImage}
//       alt="Creative brain visualization"
//       className="w-48 h-48 object-contain opacity-100 filter grayscale"
//     />
//   </div>
//   {/* Main content */}
//   <div className="container mx-auto px-4 py-16 md:py-24 relative z-20 w-full">
//     <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[70vh]">
//       <div className="space-y-6 md:space-y-8">
//         <div className="space-y-2">
//           <h1 className="text-4xl md:text-6xl lg:text-7xl font-black font-heading leading-tight">
//             WE DESIGN
//           </h1>
//           <span className="text-4xl md:text-5xl lg:text-6xl font-heading font-semibold">
//             WITH IMPACT
//           </span>
//         </div>
//         <div className="flex flex-col sm:flex-row gap-4 justify-start items-start pt-0">
//           <Button
//             size="lg"
//             className="bg-black text-white font-semibold rounded-none px-8 py-3 text-lg"
//           >
//             Get Started
//           </Button>
//           <Button
//             variant="outline"
//             size="lg"
//             className="border-black text-black hover:bg-foreground rounded-none hover:text-background font-semibold px-8 py-3 text-lg bg-transparent"
//           >
//             See Work
//           </Button>
//         </div>
//       </div>
//       <div className="relative flex justify-center lg:justify-end">
//         <div className="relative w-full max-w-md h-64 md:h-80 lg:h-96">
//           <Image
//             src={BrainImage}
//             alt="Creative brain visualization"
//             className="w-full h-full object-contain opacity-60 filter grayscale"
//           />
//         </div>
//       </div>
//     </div>
//   </div>
// </section>
//       {/* Main Studio Section */}
//       <section className="relative top-0 w-full h-full min-h-screen py-16 md:py-24">
//         <div
//           className="absolute bottom-0 left-0 w-full bg-cover bg-center z-10"
//           style={{ backgroundImage: `url(${SectionImage?.src})` }}
//         >
//           <div className="mx-auto px-4 h-full flex items-center">
//             <div className="w-full text-center space-y-6 md:space-y-8 py-8">
//               <h2 className="text-5xl md:text-7xl lg:text-8xl font-black font-heading tracking-tight">
//                 MAVROS STUDIO
//               </h2>
//               <div className="max-w-4xl mx-auto space-y-4 text-left">
//                 <h3 className="text-white text-2xl md:text-3xl font-bold font-heading">Who We Are?</h3>
//                 <p className="text-white text-base md:text-lg leading-relaxed">
//                   We're a strategic-first digital studio that helps businesses to make unflintered association. From
//                   concept to screen.
//                 </p>
//               </div>
//               <div className="space-y-4">
//                 <h4 className="text-3xl md:text-5xl lg:text-6xl font-black font-heading text-muted leading-tight">
//                   We build fast,
//                   <br />
//                   smart, and bold.
//                 </h4>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//       {/* Services Preview Section */}
// <section className="relative bg-card text-card-foreground px-9 py-16 md:py-24">
//   <div className="w-full">
//     <div className="mb-0">
//       <h2 className="text-2xl pl-[32px] md:text-3xl font-bold text-gray-900 mb-0">What We Do?</h2>
//     </div>
//     <div className="grid grid-cols-1 p-8 md:grid-cols-2 gap-8 md:gap-8">
//       {services.map((service) => (
//         <div key={service.id} className="flex flex-col space-y-4">
//           <Card className="border-2 py-0 border-black bg-white hover:shadow-lg transition-shadow duration-300">
//             <CardContent className="p-6 md:p-8">
//               <div className="flex flex-col">
//                 {service.icon}
//                 <h3 className="text-7xl md:text-6xl lg:text-7xl font-bold leading-tight mt-6">{service.title}</h3>
//               </div>
//             </CardContent>
//           </Card>
//           <div className="flex flex-col">
//             <h4 className="text-lg font-bold text-black mb-1 tracking-wide">{service.subtitle}</h4>
//             <p className="text-sm text-gray-700 leading-relaxed">{service.description}</p>
//           </div>
//         </div>
//       ))}
//     </div>
//   </div>
// </section>
//       {/* work */}
//       <section className="bg-studio-black text-studio-white py-0 px-6" id="work">
//          <div
//           className="bottom-0 left-0 w-full bg-cover bg-center z-10"
//           style={{ backgroundImage: `url(${Rectangle?.src})` }}
//         >
//         <div className="container mx-auto">
//           <div className="text-left mb-16">
//             <h2 className="text-4xl md:text-6xl font-black text-studio-white mb-8 tracking-tight">
//               Work
//             </h2>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             <div className="space-y-4">
//               {projects.map((project, index) => (
//                 <div key={index} className="border-b border-studio-gray pb-4 hover:border-studio-white transition-colors cursor-pointer">
//                   <h3 className="text-lg font-medium text-studio-white">
//                     {project}
//                   </h3>
//                 </div>
//               ))}
//             </div>

//             <div className="bg-studio-gray/20 min-h-[400px] flex items-center justify-center">
//               <div className="text-center text-studio-light-gray">
//                 <div className="w-16 h-16 border-2 border-studio-light-gray mx-auto mb-4"></div>
//                 <p>Project Preview</p>
//               </div>
//             </div>
//           </div>
//         </div>
//          <div className="container mx-auto text-center">
//         <div className="max-w-4xl mx-auto mb-12">
//           <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tight leading-tight">
//             Let's Build<br />
//             What Matters.
//           </h2>
//           <p className="text-lg text-studio-light-gray max-w-2xl mx-auto mb-8 leading-relaxed">
//             Tell us what you're dreaming of.<br />
//             We'll make it bold, minimal and unforgettable.
//           </p>
//         </div>

//         <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
//           <Button 
//             size="lg" 
//             className="bg-studio-white text-studio-black hover:bg-studio-light-gray font-bold px-8 py-3 text-lg"
//           >
//             Get Started →
//           </Button>
//           <Button 
//             size="lg" 
//             className="bg-studio-white text-studio-black hover:bg-studio-light-gray font-bold px-8 py-3 text-lg"
//           >
//             Get Started →
//           </Button>
//           <Button 
//             size="lg" 
//             className="bg-studio-white text-studio-black hover:bg-studio-light-gray font-bold px-8 py-3 text-lg"
//           >
//             Get Started →
//           </Button>
//         </div>
//       </div>
//       </div>
//       </section>
//       {/* Footer */}
//       <footer className="bg-white py-0">
//          <div
//           className="bg-white bottom-0 left-0 h-full max-h-[300px] w-full bg-cover bg-center z-10"
//           style={{ backgroundImage: `url(${MAVROS?.src})` }}
//         />
//         <div className="container mx-auto py-7 px-9 text-center">
//           <p className="text-muted-foreground">© 2025 MAVROS STUDIO. All rights reserved.</p>
//         </div>
//       </footer>
//     </div>
//   )
// }



export default function Home() {
  return (
    <div className="min-h-screen bg-white text-foreground overflow-hidden">
      {/* Hero Section */}
      {/* <section className="relative min-h-screen text-card-foreground">
        
        <div
          className="absolute top-0 left-0 w-full h-24 md:h-32 bg-cover bg-center bg-no-repeat z-10 flex justify-center items-center"
          style={{ backgroundImage: `url(${TopImage.src})` }}
        >
          <div className="opacity-60 filter grayscale">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-foreground rounded-full"></div>
          </div>
        </div>
     
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[70vh] pt-8">
            <div className="space-y-6 md:space-y-8 text-center lg:text-left">
              <div className="space-y-2">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight">
                  WE DESIGN
                </h1>
                <span className="text-4xl md:text-5xl lg:text-6xl font-semibold block">
                  WITH IMPACT
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                <Button
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Get Started
                </Button>
                <Button
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  See Work
                </Button>
              </div>
            </div>
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm md:max-w-md h-64 md:h-80 lg:h-96">
                <img
                  src={BrainImage.src}
                  alt="Creative brain visualization"
                  className="w-full h-full object-contain opacity-60 filter grayscale"
                />
              </div>
            </div>
          </div>
        </div>
      </section> */}
      <section className="relative min-h-screen text-black w-full">
        <div className="absolute top-0 left-0 w-full h-30 bg-cover bg-center bg-no-repeat z-10 px-8 flex justify-center items-center"
          style={{ backgroundImage: `url(${TopBgImage?.src})` }}>
          <Image
            src={TopImage}
            alt="Creative brain visualization"
            className="w-48 h-48 object-contain opacity-100 filter grayscale"
          />
        </div>
        {/* Main content */}
        <div className="pl-[90px] pr-[90px] mx-auto px-4 py-16 md:py-24 relative z-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[70vh]">
            <div className="space-y-6 md:space-y-8">
              <div className="space-y-2">
                <h1 className="text-4xl md:text-6xl lg:text-[6rem] font-black font-heading leading-tight">
                  WE DESIGN
                </h1>
                <span className="text-4xl md:text-5xl lg:text-[4.75rem] font-heading font-semibold">
                  WITH IMPACT
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-start items-start pt-0">
                <Button
                  size="lg"
                  className="bg-black text-white font-semibold rounded-none px-8 py-3 text-lg"
                >
                  Get Started
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className=" border-2 border-black text-black hover:bg-foreground rounded-none hover:text-background font-semibold px-8 py-3 text-lg bg-transparent"
                >
                  See Work
                </Button>
              </div>
            </div>
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md h-64 md:h-80 lg:h-96">
                <Image
                  src={BrainImage}
                  alt="Creative brain visualization"
                  className="w-full object-contain opacity-30 filter grayscale"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Studio Section */}
      <section
        className="relative min-h-screen bg-studio-black text-studio-white py-16 md:py-24 bg-cover bg-center"
        style={{ backgroundImage: `url(${SectionImage.src})` }}
      >
        <div className="absolute inset-0 bg-studio-black/60"></div>
        <div className="container mx-auto px-4 h-full flex items-center relative z-10">
          <div className="w-full text-center space-y-6 md:space-y-8">
            <h2 className="text-4xl md:text-6xl lg:text-8xl mb-[100px] font-black tracking-tight px-10 pl-[100px] pr-[100px]">
              <Image src={MavrosStudio} alt="MAVROS STUDIO" className="w-full h-auto mx-auto" />
            </h2>
            <div className=" mx-auto px-10 pl-[100px] pr-[100px] space-y-4 text-left md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold">Who We Are?</h3>
              <p className="text-base md:text-lg leading-relaxed">
                We’re a design-first digital studio that believes in raw, unfiltered execution.
                From scratch to screen
              </p>
            </div>
            <div className="space-y-4 px-10 pl-[100px] pr-[100px]">
              <h4 className="text-3xl md:text-5xl lg:text-6xl font-black text-studio-light-gray leading-tight">
                <Image src={Webuildfast} alt="MAVROS STUDIO" className="w-full h-auto mx-auto" />,<br />
                <Image src={Smartandbold} alt="MAVROS STUDIO" className="w-full h-auto mx-auto" />
              </h4>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative text-card-foreground px-9 py-16 md:py-24">
        <div className="w-full">
          <div className="mb-0">
            <h2 className="text-2xl pl-[32px] md:text-3xl font-bold text-gray-900 mb-0">What We Do?</h2>
          </div>
          <div className="grid grid-cols-1 p-8 md:grid-cols-2 gap-30 rounded-none md:gap-30">
            {services.map((service) => (
              <div key={service.id} className="flex flex-col space-y-4">
                <Card className="border-2 py-0 border-black bg-white hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6 md:p-8">
                    <div className="flex flex-col">
                      {service.icon}
                      <h3 className="text-7xl  text-black md:text-6xl lg:text-7xl font-bold leading-tight mt-6">{service.title}</h3>
                    </div>
                  </CardContent>
                </Card>
                <div className="flex flex-col">
                  <h4 className="text-lg font-bold text-black mb-1 tracking-wide">{service.subtitle}</h4>
                  <p className="text-sm text-gray-700 leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Work Section deon*/}

      <section
        className="bg-studio-black text-studio-white py-16 md:py-24 px-4 md:px-6 bg-cover"
        style={{ backgroundImage: `url(${Rectangle?.src})` }}
        id="work"
      >
        <div className="container max-w-[82rem] mx-auto relative z-10">
          <div className="text-left mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-studio-white mb-2 tracking-tight">
              Work
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="space-y-4">
              {projects.map((project, inedx) => (
                <div
                  key={inedx}
                  className={`mt-0 mb-0 bg-cover bg-center p-8 rounded-lg`}
                  style={{
                    backgroundImage: inedx === 0 ? `url(${ButtonHover?.src || ""})` : 'none',
                  }}
                >
                  <div className="transition-colors cursor-pointer flex justify-between items-center">
                    <h3 className={`font-bold text-2xl ${inedx === 0 ? " text-black" : " text-gray-400"}`}>
                      {project}
                    </h3>
                    <div>
                      {inedx === 0 ?
                        <Image src={BlackArrow} className="h-5 w-5" alt="ChevronRight" />
                        :
                        <Image src={WhiteArrow} className="h-5 w-5" alt="ChevronRight" />
                      }
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-4">
              {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full md:h-[200px]"> */}
              <div className="bg-studio-gray/20 bg-white min-h-[550px] md:min-h-[550px]flex items-center justify-center rounded-lg">
                <div className="text-center text-studio-light-gray">
                  <div className="w-16 h-16  border-2 border-studio-light-gray mx-auto mb-4 rounded"></div>
                  <p>Project Preview</p>
                </div>
              </div>
              {/* <div className="bg-studio-gray/20 bg-white min-h-[200px] md:min-h-[200px] flex items-center justify-center rounded-none">
                <div className="text-center text-studio-light-gray">
                  <div className="w-16 h-16 border-2 border-studio-light-gray mx-auto mb-4 rounded"></div>
                  <p>Project Preview</p>
                </div>
              </div>
              <div className="bg-studio-gray/20 bg-white min-h-[250px] md:min-h-[250px] flex items-center justify-center rounded-none">
                <div className="text-center text-studio-light-gray">
                  <div className="w-16 h-16 border-2 border-studio-light-gray mx-auto mb-4 rounded"></div>
                  <p>Project Preview</p>
                </div>
              </div> */}
            </div>
          </div>
          <div className="text-left">
            <div className="mx-auto mb-12">
              <h1 className=" md:text-[7.75rem] font-black mb-8 tracking-tight leading-tight">
                < h1 className="flex ">
                  Let's Build <Image src={Dot} alt="Dot" /><br />
                </h1>
                What Matters.
              </h1>
            </div>
          </div>
          <div className="text-center">
            <div className="flex bg-[white] flex-col sm:flex-row gap-55 justify-center items-center mb-12">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-white text-black font-bold p-8 text-3xl hover:bg-white"
              >
                Get Started <Image src={ChevronRight} className="h-5 w-5" alt="ChevronRight" />
              </Button>
              <Button
                size="lg"
                className="w-full sm:w-auto bg-white text-black font-bold  text-3xl p-8 hover:bg-white"
              >
                View Portfolio <Image src={ChevronRight} className="h-5 w-5" alt="ChevronRight" />
              </Button>
              <Button
                size="lg"
                className="w-full sm:w-auto bg-white text-black font-bold  text-3xl p-8 hover:bg-white"
              >
                Contact Us <Image src={ChevronRight} className="h-5 w-5" alt="ChevronRight" />
              </Button>
            </div>
          </div>
          <div className="flex  flex-col sm:flex-row gap-55 justify-center items-center mb-0">
            <h2 className="text-lg text-studio-light-gray text-left ml-0 max-w-2xl mx-auto mb-0 leading-relaxed ">
              Tell us what you're dreaming of.<br />
              We’ll make it loud, minimal, and unforgettable.
            </h2>
            <p className="text-lg mr-0 text-studio-light-gray max-w-2xl mx-auto mb-0 leading-relaxed underline">
              dominate@mavrosstudio.com
            </p>
          </div>
        </div>
      </section>
      <footer className="bg-background py-16 px-8">
        <div
          className="h-32 md:h-68 w-full bg-cover bg-center mb-8 p-5"
          style={{ backgroundImage: `url(${MavrosLogo.src})` }}
        />
        <div className="flex justify-between mx-auto px-4 text-center">
          <div>
            <p className="text-muted-foreground font-bold">MAVROS STUDIO</p>
            <p className="text-muted-foreground ml-[-7px] mt-[-4px] flex justify-start">
              <Image src={Instagram} alt="Instagram" className=" w-8 h-8" />
              <Image src={Fackbook} alt="Fackbook" className=" w-8 h-8" />
              <Image src={Linkedin} alt="Linkedin" className=" w-8 h-8" />
            </p>
          </div>
          <div>
            <p className="text-muted-foreground font-bold">
              2025
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
