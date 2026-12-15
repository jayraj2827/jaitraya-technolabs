export const PROJECTS_DATA = {
  meta: {
    title: 'R&D Projects — Robotics & Multi-Agent Labs | Jaitraya TechnoLabs LLP',
    description:
      'Internal engineering research across multi-agent assistants (FRIDAY), bipedal humanoid prototyping (MK1), and Raspberry Pi robotic manipulators (Veronica).',
    canonicalPath: '/projects'
  },

  hero: {
    eyebrow: 'Internal R&D · Software & Hardware',
    titleLead: 'Exploring physical robotics',
    titleMuted: 'and autonomous software systems.',
    subtitle:
      'Alongside our institutional platforms and client work, our team builds internal hardware and software prototypes to test emerging capabilities firsthand.',
    railLabel: 'Prototypes',
    railLinks: [
      { label: 'FRIDAY', scrollTo: 'friday' },
      { label: 'MK1 Robotics', scrollTo: 'mk1' },
      { label: 'Veronica Arm', scrollTo: 'veronica' }
    ],
    railRightText: 'Gujarat Hardware & AI Lab'
  },

  projects: [
    {
      id: 'friday',
      name: 'FRIDAY',
      badge: 'Concept · Multi-Agent R&D',
      tag: 'Software Prototype',
      subtitle: 'Autonomous Multi-Agent Virtual Assistant Architecture',
      description:
        'FRIDAY is an internal assistant research concept exploring coordinated decision-making—delegating user requests across focused helpers managing local memory, computer vision, voice interaction, and structured workflows.',
      highlights: [
        'Decentralized multi-agent task planning',
        'Persistent episodic & semantic memory',
        'Integrated vision, audio, and code tools',
        'Local execution with strict privacy boundaries'
      ],
      focus: 'Task Decomposition · Context Memory · Safe Tool Execution'
    },
    {
      id: 'mk1',
      name: 'MK1 Humanoid Robotics',
      badge: 'Experimental Prototype',
      tag: 'Hardware R&D',
      subtitle: 'Bipedal Dynamics & Embedded Actuation Exploration',
      description:
        'MK1 investigates the mechanical and computational integration required for bipedal mobility—combining multi-axis servo motion, real-time IMU balance feedback, and low-latency embedded control loops.',
      highlights: [
        'Multi-axis high-torque servo linkages',
        'IMU sensor fusion & balance compensation',
        'Microcontroller real-time motion loops',
        'Dedicated power & thermal monitoring'
      ],
      focus: 'Kinematic Stability · Servo Bus Timing · Embedded Firmware'
    },
    {
      id: 'veronica',
      name: 'Veronica Robotic Arm',
      badge: 'Kinematic Prototype',
      tag: 'Integrated System',
      subtitle: 'Articulated Precision Manipulator & Raspberry Pi Host',
      description:
        'Veronica is a 5-DOF articulated robotic arm testbed controlled by an onboard Raspberry Pi and custom motor controllers, pairing inverse kinematics trajectory planning with optical object localization.',
      highlights: [
        '5-DOF articulated kinematic geometry',
        'Raspberry Pi onboard host controller',
        'Camera-guided pick-and-place tracking',
        'Modular gripper & end-effector mounts'
      ],
      focus: 'Inverse Kinematics · Visual Object Tracking · SBC Firmware'
    }
  ]
};
