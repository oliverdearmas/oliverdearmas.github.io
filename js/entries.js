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
// including capitals and .jpg / .png / .webp. Leave image as "" for no photo.
// In text: a blank line starts a new paragraph; lines starting "- " are bullets.

const ENTRIES = [
  {
    date: "2026-08-16",
    title: "WE WANT AN L1 ROCKET!",
    text: `My club members and I met up over the phone and at local cafes to plan and design our L1 project. We did a lot of brainstorming, CAD, and OpenRocket, and we also consulted UF’s Swamp Launch team for design feedback.

Next step: Formally write out the scope of our project and decide on materials and how far we want to take it at each step.`,
    images: [
      {
        src: "assets/images/optimized/notebook/notebook_summer_meeting2.webp",
        width: 960,
        height: 720,
        alt: "Club members together at a rocket project event",
      },
      {
        src: "assets/images/optimized/notebook/notebook_summer_meeting.webp",
        width: 960,
        height: 1280,
        alt: "Rocket design work on a laptop during a project meeting",
      },
      {
        src: "assets/images/optimized/notebook/notebook_planning_full.webp",
        width: 768,
        height: 1024,
        alt: "Early side-view sketch of the L1 rocket design",
      },
      {
        src: "assets/images/optimized/notebook/notebook_planning_aft2.webp",
        width: 768,
        height: 1024,
        alt: "Notebook page outlining L1 rocket structure and features",
      },
      {
        src: "assets/images/optimized/notebook/notebook_planning_aft.webp",
        width: 960,
        height: 1280,
        alt: "Notebook sketch of the rocket aft structure",
      },
      {
        src: "assets/images/optimized/notebook/notebook_planning_recovery.webp",
        width: 768,
        height: 1024,
        alt: "Notebook sketch of the rocket recovery system",
      },
      {
        src: "assets/images/optimized/notebook/notebook_openrocket.webp",
        width: 960,
        height: 515,
        alt: "OpenRocket simulation of the L1 rocket",
      },
    ],
  },
  {
    date: "2026-08-23",
    title: "Begin to order parts",
    text: `Created a budget and BOM. Then, ordered parts based on our CAD designs. This was very back and forth with Mr. Perez to decide on the appropriate amount we were able to spend on each component. We chose to use G10 fiberglass for the fins and ASA for the nosecone, as well as quantum tubing (QT) for the body tube.

Problems or decisions: Decided on materials and specs.`,
    images: [
      {
        src: "assets/images/optimized/notebook/notebook_qt_measurement.webp",
        width: 960,
        height: 1280,
        alt: "Measuring quantum tubing for the rocket",
      },
    ],
    link: "", // path to the BOM PDF
    linkText: "View the bill of materials (PDF)",
  },
  {
    date: "2026-08-30",
    title: "",
    text: ``,
    image: "",
    caption: "",
    draft: true, // hidden until you write it up
  },
  {
    date: "2026-09-06",
    title: "Reconsideration & Doubt",
    text: `We were thinking about how maybe it would be better to do a plane and have the L1 be an aerospace club project. This caused us to do a ton of research on regenerative air braking planes, and we used Gemini notebook to organize everything. We settled on sticking with the L1 because it was more exciting and we believed it had more potential to be upgraded.`,
    image: "",
    caption: "",
  },
  {
    date: "2026-09-13",
    title: "Nosecone redesign & waiting for parts",
    text: `We redesigned the nosecone after agreeing that we wanted to include more things in our avionics bay, rather than just a store-bought altimeter. We 3D printed the nose cone out of ASA and wanted to vapor smooth it.

Problems or decisions: Waiting for the printer and changing the design of the nosecone.

Next step: Vapor smooth.`,
    images: [
      {
        src: "assets/images/optimized/notebook/notebook__nosecone_printing.webp",
        width: 960,
        height: 1280,
        alt: "A 3D printer making the rocket nosecone",
      },
      {
        src: "assets/images/optimized/notebook/notebook_nosecone_sanded.webp",
        width: 960,
        height: 720,
        alt: "The printed nosecone before vapor smoothing",
      },
    ],
  },
  {
    date: "2026-09-20",
    title: "Vapor Smoothing Fun",
    text: `We created a vapor smoothing chamber out of a plastic storage bin (making sure that it wouldn’t melt if exposed to acetone), duct tape, magnets, cardboard, and twine. We asked the chemistry teacher for permission to use acetone and poured some on paper towels at the bottom of the chamber. First we did a benchy, which came out amazing, and we moved on to a nosecone that we had suspended.

We used a bigger tub for this nosecone, and we noticed that the effect wasn’t as dramatic, so we found the smallest container that would still hold the nose cone and it was much better.

Another drawback that we found in the original design was that the binder clips used to suspend the nosecone initially bit into the soft plastic when it was being melted and warped the nose cone. We used a heat gun and some patience to recover it, but we found that simply letting it sit on a ceramic bowl and leaving it for longer worked just as well. The final result was amazing.`,
    images: [
      {
        src: "assets/images/optimized/notebook/notebook_vapor_smoothing_chamber.webp",
        width: 960,
        height: 1280,
        alt: "Nosecone suspended inside the vapor-smoothing chamber",
      },
      {
        src: "assets/images/optimized/notebook/notebook_nosecone_smooth.webp",
        width: 960,
        height: 1280,
        alt: "The smoothed nosecone",
      },
    ],
  },
  {
    date: "2026-09-27",
    title: "Fixing the Wazer",
    text: `We are lucky enough to have a water jet cutter in the STEAM center, and we found that it was perfect to cut the fins. It hadn’t been turned on for years, so we did about 2.5 hours of maintenance to get it running again. We completely drained it of the stagnant water, replaced the exit hose, updated the firmware, and replaced the old cutting mesh. The first 2 fins came out great, but we saw that there was a lot of wasted material.

In the meantime, Jorge was finding the correct tolerance of the centering rings for his laser cutting project and gluing the correct rings to the motor holder.

Next step: Optimize the cutting and finish the rest of the fins.`,
    images: [
      {
        src: "assets/images/optimized/notebook/notebook_wazer_fix.webp",
        width: 960,
        height: 1280,
        alt: "Tools and parts used while getting the Wazer running again",
      },
      {
        src: "assets/images/optimized/notebook/notebook_wazer_control_panel.webp",
        width: 960,
        height: 1280,
        alt: "The Wazer control panel",
      },
      {
        src: "assets/images/optimized/notebook/notebook_centering_ring_tolerance.webp",
        width: 960,
        height: 720,
        alt: "Laser-cut centering rings labeled with their measured diameters",
      },
      {
        src: "assets/images/optimized/notebook/notebook_centering_rings_glued.webp",
        width: 960,
        height: 1280,
        alt: "Centering rings clamped while glued to the motor holder",
      },
      {
        src: "assets/images/optimized/notebook/notebook_.webp",
        width: 960,
        height: 720,
        alt: "A prototype rocket body and centering rings on a work table",
      },
    ],
  },
  {
    date: "2026-10-04",
    title: "Cut the fins",
    text: `I cut the rest of the fins. I tried fitting 5 in the same area, but it ended up being too many and it caused the fiberglass to delaminate. So instead I cut out 2 more so that this sheet did not go to waste. We made sure everything fit together and cleaned everything off with isopropyl alcohol.

Next step: Post-process the fins.`,
    images: [
      {
        src: "assets/images/optimized/notebook/notebook_5_fins.webp",
        width: 960,
        height: 1280,
        alt: "Fiberglass fins cut from a sheet",
      },
      {
        src: "assets/images/optimized/notebook/notebook_wazer_delamination.webp",
        width: 960,
        height: 720,
        alt: "Fiberglass sheet showing delamination after cutting",
      },
      {
        src: "assets/images/optimized/notebook/notebook_wazer_delamination2.webp",
        width: 960,
        height: 1280,
        alt: "Close view of the cutting bed and fiberglass sheet",
      },
    ],
  },
  {
    date: "2026-10-11",
    title: "Fix up the fins",
    text: `This was a shorter week, so I spent the time getting the right materials to sand down the fins and get their masses.`,
    images: [
      {
        src: "assets/images/optimized/notebook/notebook_fins_sanding.webp",
        width: 960,
        height: 720,
        alt: "Sanding a fiberglass fin",
      },
    ],
  },
  {
    date: "2026-10-18",
    title: "Finishing the aft assembly",
    text: `We started the week by post-processing the cut G10 fiberglass fins. I sanded them with 240-grit sandpaper and shaped them into a bullnose profile.

- We measured the fins’ mass at 314 grams. The aft assembly was slightly too heavy, which may negatively affect stability, so we need to add more mass to the nose cone.
- We designed a body-tube cutting jig in Fusion, 3D-printed it in PETG, and taped off the cutting area. The rigid jig guided a freehand cut with a Dremel rotary tool, and the cut came out clean.
- We bonded the centering rings, motor holder, and fins with JB Weld epoxy, then left the assembly upside down to cure for 24 hours.

Next: 3D-print a guide with the correct fillet radius, then epoxy the aft assembly to the body tube.

Major milestones: cut the fins and epoxied the aft assembly.`,
    images: [
      {
        src: "assets/images/optimized/notebook/notebook_body_tube_cut.webp",
        width: 960,
        height: 720,
        alt: "Cutting the rocket body tube with a rotary tool",
      },
      {
        src: "assets/images/optimized/notebook/notebook_body_tube_cut2.webp",
        width: 960,
        height: 720,
        alt: "A second view of the body-tube cutting setup",
      },
      {
        src: "assets/images/optimized/notebook/notebook_epoxy_fins.webp",
        width: 960,
        height: 720,
        alt: "Applying epoxy to the rocket aft assembly",
      },
      {
        src: "assets/images/optimized/notebook/notebook_aft_assembly.webp",
        width: 960,
        height: 720,
        alt: "Fiberglass fins fitted around the rocket motor tube",
      },
      {
        src: "assets/images/optimized/notebook/notebook_aft.webp",
        width: 960,
        height: 1280,
        alt: "The rocket aft assembly with fins attached",
      },
      {
        src: "assets/images/optimized/notebook/notebook_rocket_assembled.webp",
        width: 960,
        height: 1280,
        alt: "The assembled rocket",
      },
    ],
  },
  {
    date: "2026-10-25",
    title: "Learning rosary knot work",
    text: `This week of class was more relaxed, and we learned how to make rosaries. We received paracord, practiced barrel knots, and made them by hand either as gifts or for ourselves.`,
    image: "",
    caption: "",
  },
  {
    date: "2026-11-01",
    title: "Planning Phase 2 and avionics groundwork",
    text: `We began planning for Phase 2 of our project, which will take place in the second semester. This phase is based on the same L1 rocket, but with active control surfaces.

In addition, we planned out our avionics, sourced all of the necessary components, and began soldering pins onto boards while creating a wiring schematic.`,
    images: [
      {
        src: "assets/images/optimized/notebook/notebook_battery_stack.webp",
        width: 960,
        height: 1280,
        alt: "Battery and charging lead for the avionics",
      },
    ],
  },
  {
    date: "2026-11-08",
    title: "Breadboarding Complete",
    text: `We took our components home and plugged them all into the breadboard according to the wiring diagram, then hooked up the telemetry to a laptop to test live. It worked! After not too much troubleshooting we were able to get a working prototype of our avionics on breadboard.

Problems or decisions: The main problem was that we hadn’t yet tested it on a battery, nor had we tested the SD card logging.

Next step: Make the perf board prototype.`,
    images: [
      {
        src: "assets/images/optimized/notebook/notebook_avionics_breadboard.webp",
        width: 960,
        height: 1280,
        alt: "Rocket avionics components connected on a breadboard",
      },
      {
        src: "assets/images/optimized/notebook/notebook_avionics_breadboard2.webp",
        width: 960,
        height: 1280,
        alt: "Breadboarded avionics connected to a laptop for testing",
      },
    ],
    video: "", // paste the YouTube link between the quotes
  },
  {
    date: "2026-11-15",
    title: "KiCAD Footprint Making",
    text: `We took all of our components and made accurate footprints for them on KiCAD. This was so that we could have the most accurate wiring diagram possible and also so that we could later on make this project into a PCB that we mill.

Problems or decisions: This step took a lot of precise measurements and we had to eyeball the spacing on some pins because the breakout boards were a little off center. This was the first time we did something like this, which is why it took an entire week.

Next step: Finally make the perf board prototype.`,
    image: "",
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
    images: [
      {
        src: "assets/images/optimized/notebook/notebook_fried_pico.webp",
        width: 960,
        height: 1280,
        alt: "The Pico board after it stopped working during soldering",
      },
    ],
  },
  {
    date: "2026-12-06",
    title: "Finishing up soldering & documentation",
    text: `Outside of class, I soldered the rest of the pins to the board and now I am wiring everything together. This was a slow and tedious process. Later on in the week we wrote our midyear engineering report.

Problems or decisions: We decided to keep on going with the same project.`,
    image: "",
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