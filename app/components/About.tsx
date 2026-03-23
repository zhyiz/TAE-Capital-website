"use client";

import { motion } from "framer-motion";
import { type IconType } from "react-icons";
import {
  SiOpenai,
  SiApple,
  SiDatabricks,
  SiTiktok,
  SiSap,
  SiAnthropic,
  SiNvidia,
} from "react-icons/si";

/* Custom SVG logos for brands not in react-icons */

function MicrosoftLogo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 23 23" fill="currentColor">
      <rect x="0" y="0" width="11" height="11" />
      <rect x="12" y="0" width="11" height="11" />
      <rect x="0" y="12" width="11" height="11" />
      <rect x="12" y="12" width="11" height="11" />
    </svg>
  );
}

function AwsLogo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size * 1.67} height={size} viewBox="0 0 304 182" fill="currentColor">
      <path d="M86.4,66.4c0,3.7,0.4,6.7,1.1,8.9c0.8,2.2,1.8,4.6,3.2,7.2c0.5,0.8,0.7,1.6,0.7,2.3c0,1-0.6,2-1.9,3l-6.3,4.2 c-0.9,0.6-1.8,0.9-2.6,0.9c-1,0-2-0.5-3-1.4C76.2,90,75,88.4,74,86.8c-1-1.7-2-3.6-3.1-5.9c-7.8,9.2-17.6,13.8-29.4,13.8 c-8.4,0-15.1-2.4-20-7.2c-4.9-4.8-7.4-11.2-7.4-19.2c0-8.5,3-15.4,9.1-20.6c6.1-5.2,14.2-7.8,24.5-7.8c3.4,0,6.9,0.3,10.6,0.8 c3.7,0.5,7.5,1.3,11.5,2.2v-7.3c0-7.6-1.6-12.9-4.7-16c-3.2-3.1-8.6-4.6-16.3-4.6c-3.5,0-7.1,0.4-10.8,1.3c-3.7,0.9-7.3,2-10.8,3.4 c-1.6,0.7-2.8,1.1-3.5,1.3c-0.7,0.2-1.2,0.3-1.6,0.3c-1.4,0-2.1-1-2.1-3.1v-4.9c0-1.6,0.2-2.8,0.7-3.5c0.5-0.7,1.4-1.4,2.8-2.1 c3.5-1.8,7.7-3.3,12.6-4.5c4.9-1.3,10.1-1.9,15.6-1.9c11.9,0,20.6,2.7,26.2,8.1c5.5,5.4,8.3,13.6,8.3,24.6V66.4z M45.8,81.6 c3.3,0,6.7-0.6,10.3-1.8c3.6-1.2,6.8-3.4,9.5-6.4c1.6-1.9,2.8-4,3.4-6.4c0.6-2.4,1-5.3,1-8.7v-4.2c-2.9-0.7-6-1.3-9.2-1.7 c-3.2-0.4-6.3-0.6-9.4-0.6c-6.7,0-11.6,1.3-14.9,4c-3.3,2.7-4.9,6.5-4.9,11.5c0,4.7,1.2,8.2,3.7,10.6 C37.7,80.4,41.2,81.6,45.8,81.6z M126.1,92.4c-1.8,0-3-0.3-3.8-1c-0.8-0.6-1.5-2-2.1-3.9L96.7,10.2c-0.6-2-0.9-3.3-0.9-4 c0-1.6,0.8-2.5,2.4-2.5h9.8c1.9,0,3.2,0.3,3.9,1c0.8,0.6,1.4,2,2,3.9l16.8,66.2l15.6-66.2c0.5-2,1.1-3.3,1.9-3.9c0.8-0.6,2.2-1,4-1 h8c1.9,0,3.2,0.3,4,1c0.8,0.6,1.5,2,1.9,3.9l15.8,67l17.3-67c0.6-2,1.3-3.3,2-3.9c0.8-0.6,2.1-1,3.9-1h9.3c1.6,0,2.5,0.8,2.5,2.5 c0,0.5-0.1,1-0.2,1.6c-0.1,0.6-0.3,1.4-0.7,2.5l-24.1,77.3c-0.6,2-1.3,3.3-2.1,3.9c-0.8,0.6-2.1,1-3.8,1h-8.6c-1.9,0-3.2-0.3-4-1 c-0.8-0.7-1.5-2-1.9-4L156,23l-15.4,64.4c-0.5,2-1.1,3.3-1.9,4c-0.8,0.7-2.2,1-4,1H126.1z M254.6,95.1c-5.2,0-10.4-0.6-15.4-1.8 c-5-1.2-8.9-2.5-11.5-4c-1.6-0.9-2.7-1.9-3.1-2.8c-0.4-0.9-0.6-1.9-0.6-2.8v-5.1c0-2.1,0.8-3.1,2.3-3.1c0.6,0,1.2,0.1,1.8,0.3 c0.6,0.2,1.5,0.6,2.5,1c3.4,1.5,7.1,2.7,11,3.5c4,0.8,7.9,1.2,11.9,1.2c6.3,0,11.2-1.1,14.6-3.3c3.4-2.2,5.2-5.4,5.2-9.5 c0-2.8-0.9-5.1-2.7-7c-1.8-1.9-5.2-3.6-10.1-5.2L246,52c-7.3-2.3-12.7-5.7-16-10.2c-3.3-4.4-5-9.3-5-14.5c0-4.2,0.9-7.9,2.7-11.1 c1.8-3.2,4.2-6,7.2-8.2c3-2.3,6.4-4,10.4-5.2c4-1.2,8.2-1.7,12.6-1.7c2.2,0,4.5,0.1,6.7,0.4c2.3,0.3,4.4,0.7,6.5,1.1 c2,0.5,3.9,1,5.7,1.6c1.8,0.6,3.2,1.2,4.2,1.8c1.4,0.8,2.4,1.6,3,2.5c0.6,0.8,0.9,1.9,0.9,3.3v4.7c0,2.1-0.8,3.2-2.3,3.2 c-0.8,0-2.1-0.4-3.8-1.2c-5.7-2.6-12.1-3.9-19.2-3.9c-5.7,0-10.2,0.9-13.3,2.8c-3.1,1.9-4.7,4.8-4.7,8.9c0,2.8,1,5.2,3,7.1 c2,1.9,5.7,3.8,11,5.5l14.2,4.5c7.2,2.3,12.4,5.5,15.5,9.6c3.1,4.1,4.6,8.8,4.6,14c0,4.3-0.9,8.2-2.6,11.6 c-1.8,3.4-4.2,6.4-7.3,8.8c-3.1,2.5-6.8,4.3-11.1,5.6C264.4,94.4,259.7,95.1,254.6,95.1z"/>
      <path d="M273.5,143.7c-32.9,24.3-80.7,37.2-121.8,37.2c-57.6,0-109.5-21.3-148.7-56.7c-3.1-2.8-0.3-6.6,3.4-4.4 c42.4,24.6,94.7,39.5,148.8,39.5c36.5,0,76.6-7.6,113.5-23.2C274.2,133.6,278.9,139.7,273.5,143.7z"/>
      <path d="M287.2,128.1c-4.2-5.4-27.8-2.6-38.5-1.3c-3.2,0.4-3.7-2.4-0.8-4.5c18.8-13.2,49.7-9.4,53.3-5 c3.6,4.5-1,35.4-18.6,50.2c-2.7,2.3-5.3,1.1-4.1-1.9C282.5,155.7,291.4,133.4,287.2,128.1z"/>
    </svg>
  );
}

function SapLogo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size * 2} height={size} viewBox="0 0 743.367 368.44" fill="currentColor">
      <g transform="translate(-446.7987,535.9143)">
        <path d="M 446.79872,-168.02763 L 822.11906,-168.02763 L 1190.1658,-535.9143 L 446.79872,-535.9143 L 446.79872,-168.02763" style="fill:currentColor;fill-rule:nonzero;stroke:none"/>
        <path d="M 887.58191,-466.77099 L 814.84541,-466.78553 L 814.84541,-292.77073 L 750.83729,-466.78553 L 688.2839,-466.78553 L 633.00416,-321.25434 C 627.18524,-357.91354 589.36226,-370.58424 558.81293,-380.06908 C 539.90144,-386.4408 518.08049,-395.80926 519.53522,-406.05056 C 519.53522,-414.54618 529.71833,-422.34353 551.53928,-421.17975 C 566.08658,-420.43784 579.17915,-419.23041 605.36429,-406.74883 L 631.54943,-451.07445 C 606.81902,-463.06142 574.81496,-470.64057 548.62982,-470.66966 L 548.62982,-470.66966 C 516.62576,-470.66966 490.44062,-460.60293 474.43859,-443.91718 C 464.25548,-432.30843 456.98183,-417.57202 456.98183,-401.2354 C 456.98183,-378.75982 465.71021,-362.81598 481.71224,-350.11619 C 497.71427,-339.42392 515.17103,-332.45577 532.62779,-327.34966 C 552.99401,-321.05068 568.99604,-315.59544 568.99604,-303.89942 C 568.99604,-299.57887 567.54131,-295.6511 564.63185,-292.49433 C 558.81293,-287.27185 551.53928,-285.29342 539.90144,-285.04611 C 519.53522,-284.66789 504.98792,-287.91193 480.25751,-302.3574 L 456.98183,-257.47898 C 481.71224,-243.57176 510.80684,-235.39618 539.90144,-235.39618 L 544.26563,-235.42527 C 568.99604,-235.89079 590.81699,-243.23717 606.81902,-256.5916 C 608.27375,-257.37715 608.27375,-258.10452 609.72848,-258.83188 L 602.45483,-239.29486 L 669.37241,-239.29486 L 679.55552,-273.16097 C 691.19336,-269.26229 704.28593,-266.99292 718.83323,-266.99292 C 733.38053,-266.99292 745.01837,-269.18956 756.65621,-272.88457 L 768.29405,-239.29486 L 875.94407,-239.29486 L 875.94407,-309.54377 L 900.67448,-309.54377 C 957.40895,-309.54377 990.86774,-338.65292 990.86774,-387.47365 C 990.86774,-441.82237 958.86368,-466.77099 887.58191,-466.77099 z M 718.83323,-317.79209 C 710.10485,-317.79209 702.8312,-319.30501 695.55755,-321.95261 L 718.83323,-395.15463 L 718.83323,-395.15463 L 742.10891,-321.71986 C 734.83526,-319.21772 727.56161,-317.79209 718.83323,-317.79209 z M 891.9461,-359.89197 L 875.94407,-359.89197 L 875.94407,-418.91037 L 891.9461,-418.91037 C 913.76705,-418.91037 931.22381,-411.76765 931.22381,-389.69939 C 931.22381,-367.0056 913.76705,-359.89197 891.9461,-359.89197" style="fill:black;fill-rule:evenodd;stroke:none"/>
      </g>
    </svg>
  );
}

function XaiLogo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size * 1.1} height={size} viewBox="150 40 550 520" fill="currentColor">
      <polygon points="557.09,211.99 565.4,538.36 631.96,538.36 640.28,93.18"/>
      <polygon points="640.28,56.91 538.72,56.91 379.35,284.53 430.13,357.05"/>
      <polygon points="201.61,538.36 303.17,538.36 353.96,465.84 303.17,393.31"/>
      <polygon points="201.61,211.99 430.13,538.36 531.69,538.36 303.17,211.99"/>
    </svg>
  );
}

/* University logos as SVG images */

const companies: { name: string; icon: IconType | React.FC<{ size?: number }> }[] = [
  { name: "OpenAI", icon: SiOpenai },
  { name: "Microsoft", icon: MicrosoftLogo },
  { name: "Apple", icon: SiApple },
  { name: "Databricks", icon: SiDatabricks },
  { name: "AWS", icon: AwsLogo },
  { name: "TikTok", icon: SiTiktok },
  { name: "SAP", icon: SiSap },
  { name: "Anthropic", icon: SiAnthropic },
  { name: "xAI", icon: XaiLogo },
  { name: "NVIDIA", icon: SiNvidia },
];

const universities = [
  { name: "Stanford", src: "/logos/stanford.svg", w: 32 },
  { name: "MIT", src: "/logos/mit.svg", w: 120 },
  { name: "UIUC", src: "/logos/uiuc.svg", w: 120 },
  { name: "CMU", src: "/logos/cmu.svg", w: 140 },
  { name: "Caltech", src: "/logos/caltech.svg", w: 100 },
];

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8 },
};

export default function About() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-32">
      <motion.div className="max-w-3xl text-center" {...fadeInUp}>
        <h2 className="text-sm tracking-[0.3em] uppercase text-white/40 mb-8">
          About
        </h2>
        <div className="text-2xl md:text-3xl font-light leading-relaxed text-white/90 space-y-4">
          <p>We trade anything that makes money.</p>
          <p>Systematic strategies, global markets, cutting-edge technology.</p>
          <p className="font-semibold text-white">If there&apos;s alpha, we capture it.</p>
        </div>
      </motion.div>

      <motion.div
        className="mt-24 text-center"
        {...fadeInUp}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <p className="text-sm tracking-[0.3em] uppercase text-white/40 mb-12">
          Our people come from
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-8 max-w-5xl">
          {companies.map(({ name, icon: Icon }) => (
            <div
              key={name}
              className="text-white/25 hover:text-white/60 transition-colors duration-300"
              title={name}
            >
              <Icon size={28} />
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="mt-14 text-center"
        {...fadeInUp}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-6">
          {universities.map(({ name, src, w }) => (
            <div
              key={name}
              className="opacity-25 hover:opacity-60 transition-opacity duration-300"
              title={name}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={name} width={w} height={36} />
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
