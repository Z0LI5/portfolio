import Link from "next/link";
import { GeistSans } from "geist/font/sans";
import "./resume.css";

export const metadata = { title: "Nikhil Devisetty | Electrical Engineer" };

const jobs = [
  {
    company: "Interune",
    role: "Electrical Engineer",
    dates: "Current role",
    details: [],
  },
  {
    company: "Bespoke Silicon Group",
    role: "Undergraduate Research Assistant",
    dates: "Apr 2025 – Present",
    details: [
      "Tested performance and reliability across 12 Hammerhead supercomputer units and helped configure high-density server racks.",
      "Developed a way to transfer system files remotely over UART to simplify server updates.",
    ],
  },
  {
    company: "UW Medicine",
    role: "Software Engineer",
    dates: "Jan – Jun 2025",
    details: [
      "Worked on a six-person team to build an ESP32 tracking system for up to 6,000 assets. Extended tracker battery life by 80% using deep sleep.",
      "Built an asynchronous Python service to process MQTT messages, designed an event-driven MongoDB architecture and developed a React interface for live tracking.",
    ],
  },
  {
    company: "EOSPACE Inc.",
    role: "Electrical Engineering Intern",
    dates: "Jun 2023 – Sep 2024",
    details: [
      "Designed an Arduino-based induction heater that cut power consumption by 92%. PID control reduced processing time by 25% and held temperature within ±5°C.",
      "Tuned resonance to within ±2 kHz, designed custom sensor PCBs and validated circuits for lithium niobate modulators in LTspice.",
      "Prototyped mounts using SolidWorks, 3D printing and CNC machining. Returned in 2024 to lead production efficiency projects.",
    ],
    link: "/projects/induction-heating",
  },
  {
    company: "Advanced Robotics at UW",
    role: "Hardware Team",
    dates: "Oct 2022 – Present",
    details: [
      "Worked with mechanical, software and systems teams to build an autonomous robot for the RoboMaster North America competition.",
      "Designed an OLED display board in Altium, managed PCB development across subsystems and worked with manufacturing partners to improve board production.",
    ],
  },
];
const skills = [
  ["Programming", "C, C++, Rust, Python, Java, Verilog, SystemVerilog, React"],
  ["Embedded systems", "ARM Cortex-M, ESP32, STM32, I²C, CAN, SPI, UART"],
  [
    "Hardware",
    "PCB design, component placement, low-power design, signal processing",
  ],
  ["Tools", "Altium, LTspice, ModelSim, Quartus Prime, SolidWorks"],
];
export default function Home() {
  return (
    <div className={`resume ${GeistSans.className}`}>
      <section className="intro">
        <h1>Hi, I’m Nikhil.</h1>
        <p>
          Electrical Engineer at <b>Interune</b>
        </p>
        <p>
          I design circuit boards and write firmware for sensors, robots and
          embedded systems.
        </p>
        <a href="#experience">Experience ↓</a>
      </section>
      <section id="experience" className="resumeSplit">
        <h2>Experience</h2>
        <div className="jobs">
          {jobs.map((job) => (
            <div key={job.company}>
              <div className="jobTop">
                <h3>{job.company}</h3>
                <span>{job.dates}</span>
              </div>
              <strong>{job.role}</strong>
              {job.details.map((line) => (
                <p key={line}>{line}</p>
              ))}
              {job.link && (
                <Link href={job.link}>Induction heating project →</Link>
              )}
            </div>
          ))}
        </div>
      </section>
      <section className="resumeSplit">
        <h2>Education</h2>
        <div>
          <div className="jobTop">
            <h3>University of Washington</h3>
            <span>Sep 2022 – Dec 2025</span>
          </div>
          <strong>B.S. in Electrical and Computer Engineering</strong>
          <p>
            Seattle, WA · Coursework in computer architecture, control systems
            and digital signal processing.
          </p>
        </div>
      </section>
      <section className="resumeSplit">
        <h2>Projects</h2>
        <Link href="/projects">View all projects →</Link>
      </section>
      <section className="toolbox">
        <h2>Technical skills</h2>
        <div className="skills grid grid-flow-dense sm:grid-cols-2 lg:grid-cols-4">
          {skills.map(([name, list]) => (
            <div key={name}>
              <h3>{name}</h3>
              <p>{list}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
