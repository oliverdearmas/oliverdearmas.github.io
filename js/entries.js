// YOUR WEEKLY ENTRIES. This is the only file you edit each week.
//
// BLANK ENTRY: copy the block below (without the //), paste it under
// the line "const ENTRIES = [" and fill it in.
//
//   {
//     date: "2027-01-03",   // first day of that week, YYYY-MM-DD
//     title: "",
//     text: `What I did.
//
// Problems or decisions:
//
// Next step: `,
//     image: "",            // "assets/images/notebook/your-photo.jpg"
//     caption: "",
//     video: "",            // YouTube link
//     link: "",             // any file or page
//     linkText: "",
//   },
//
// Photos go in assets/images/notebook/. The name must match exactly,
// including capitals and .jpg / .png. Leave image as "" for no photo.
// In text: a blank line starts a new paragraph; lines starting "- " are bullets.

const ENTRIES = [
  {
    date: "2026-10-18",
    title: "Finishing the aft assembly",
    text: `We started the week by post-processing the cut G10 fiberglass fins. I sanded them with 240-grit sandpaper and shaped them into a bullnose profile.

- We measured the fins’ mass at 314 grams. The aft assembly was slightly too heavy, which may negatively affect stability, so we need to add more mass to the nose cone.
- We designed a body-tube cutting jig in Fusion, 3D-printed it in PETG, and taped off the cutting area. The rigid jig guided a freehand cut with a Dremel rotary tool, and the cut came out clean.
- We bonded the centering rings, motor holder, and fins with JB Weld epoxy, then left the assembly upside down to cure for 24 hours.

Next: 3D-print a guide with the correct fillet radius, then epoxy the aft assembly to the body tube.

Major milestones: cut the fins and epoxied the aft assembly.`,
    image: "assets/images/notebook/week-10-18.jpg",
    caption: "",
  },
  {
    date: "2026-10-25",
    title: "Learning rosary knot work",
    text: `This week of class was more relaxed, and we learned how to make rosaries. We received paracord, practiced barrel knots, and made them by hand either as gifts or for ourselves.`,
    image: "assets/images/notebook/week-10-25.jpg",
    caption: "",
  },
  {
    date: "2026-11-01",
    title: "Planning Phase 2 and avionics groundwork",
    text: `We began planning for Phase 2 of our project, which will take place in the second semester. This phase is based on the same L1 rocket, but with active control surfaces.

In addition, we planned out our avionics, sourced all of the necessary components, and began soldering pins onto boards while creating a wiring schematic.`,
    image: "assets/images/notebook/week-11-01.jpg",
    caption: "",
  },
  {
    date: "2026-11-08",
    title: "Breadboarding Complete",
    text: `We took our components home and plugged them all into the breadboard according to the wiring diagram, then hooked up the telemetry to a laptop to test live. It worked! After not too much troubleshooting we were able to get a working prototype of our avionics on breadboard.

Problems or decisions: The main problem was that we hadn’t yet tested it on a battery, nor had we tested the SD card logging.

Next step: Make the perf board prototype.`,
    image: "",
    caption: "Us moving the thing around",
    video: "", // paste the YouTube link between the quotes
  },
  {
    date: "2026-11-15",
    title: "KiCAD Footprint Making",
    text: `We took all of our components and made accurate footprints for them on KiCAD. This was so that we could have the most accurate wiring diagram possible and also so that we could later on make this project into a PCB that we mill.

Problems or decisions: This step took a lot of precise measurements and we had to eyeball the spacing on some pins because the breakout boards were a little off center. This was the first time we did something like this, which is why it took an entire week.

Next step: Finally make the perf board prototype.`,
    image: "assets/images/notebook/kicad-layouts.png",
    caption: "",
  },
  {
    date: "2026-11-22",
    title: "No School, Thanksgiving break",
    text: `We took it easy and planned out next steps. This planning included adding an eyebolt screw to lock the avionics to the nosecone and the layout of the board so that the limit switch has enough room to trigger.`,
    image: "",
    caption: "",
  },
  {
    date: "2026-11-29",
    title: "Soldering & Failing",
    text: `We began soldering the components to the perf board. We started with hot gluing the limit switch to the side of the board and adding the battery and battery charging module on the first day. Then, while soldering the Pico to the perf board, I accidentally had the iron too hot and it melted the plastic piece of the pins. So I spent roughly 20 minutes just reforming it only to find out that the Pico was fried and wouldn’t turn on. We do not know if this was caused by the soldering mistake or if it came malfunctioning.

Next step: Continue soldering.`,
    image: "assets/images/notebook/soldering1.jpg",
    caption: "",
  },
  {
    date: "2026-12-06",
    title: "Finishing up soldering & documentation",
    text: `Outside of class, I soldered the rest of the pins to the board and now I am wiring everything together. This was a slow and tedious process. Later on in the week we wrote our midyear engineering report.

Problems or decisions: We decided to keep on going with the same project.`,
    image: "assets/images/notebook/soldering2.jpg",
    caption: "",
    link: "", // e.g. "assets/pdf/midyear-report.pdf"
    linkText: "Read the midyear report",
  },
  {
    date: "2026-12-13",
    title: "Semester exams, no class",
    text: ``,
    image: "",
    caption: "",
  },
  {
    date: "2026-12-20",
    title: "Christmas break",
    text: `No class. However, I worked on documentation and website fixing.`,
    image: "",
    caption: "",
  },
  {
    date: "2026-12-27",
    title: "Finished website and soldering catchup",
    text: ``,
    image: "",
    caption: "",
    draft: true, // hidden. Delete this line once the week is done and written up
  },
];