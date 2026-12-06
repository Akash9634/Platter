import restaurant from "../assets/optimized/restaurant.webp";
import cafe from "../assets/experience/Cafe_interior.jpg";
import food from "../assets/experience/Dish1.jpg";
// Illustrative studies: replace with approved client material when available.
export const projects = [
  {
    slug: "the-neighbourhood-table", number: "01", title: "The neighbourhood table.", category: "Concept & launch", label: "RESTAURANT / FROM IDEA TO OPENING", image: restaurant, alt: "A considered restaurant interior with intimate dining areas",
    intro: "A neighbourhood restaurant imagined around one simple ambition: becoming the place people return to.",
    challenge: "How do you create a distinctive restaurant that feels like it belongs, while building a practical business behind the experience?",
    approach: ["Understand the neighbourhood, guest profiles and competitive landscape before defining the concept.", "Bring menu development, kitchen flow and the dining experience into one coherent plan.", "Build a feasibility model, opening checklist and team training programme before launch."],
    deliverables: ["Concept positioning & feasibility", "Menu strategy & food costing", "Kitchen workflow & launch planning"],
    outcome: "A clear route from creative idea to opening day, with the guest experience and operating model considered together.",
  },
  {
    slug: "a-fresh-perspective", number: "02", title: "A fresh perspective.", category: "Turnaround", label: "RESTAURANT / RESET & REBUILD", image: food, alt: "A carefully composed dish with detailed culinary presentation",
    intro: "An established restaurant, reconsidered from the plate up. A concept study in finding a stronger way forward.",
    challenge: "When a busy restaurant struggles with margins and inconsistent service, where should the reset begin?",
    approach: ["Audit purchasing, food costs, menu performance and the flow of a typical service.", "Simplify the menu around guest favourites, kitchen capacity and contribution margins.", "Introduce clearer prep routines, team responsibilities and a practical performance review rhythm."],
    deliverables: ["Operational & commercial audit", "Menu engineering & pricing", "Service SOPs & team training"],
    outcome: "A prioritised turnaround roadmap that connects day-to-day improvements with a more resilient business model.",
  },
  {
    slug: "room-to-grow", number: "03", title: "Room to grow.", category: "Expansion", label: "CAFÉ / A REPEATABLE BRAND", image: cafe, alt: "A bright café interior with warm wood and contemporary seating",
    intro: "Taking the character of an independent café and building the systems to carry it into new neighbourhoods.",
    challenge: "How can a hospitality brand expand without losing the detail and consistency that made its first location special?",
    approach: ["Identify what makes the original concept work and assess its readiness for expansion.", "Document recipes, service standards, procurement and training in an accessible operating playbook.", "Develop a franchise framework, location criteria and launch support plan for future partners."],
    deliverables: ["Expansion readiness review", "Brand standards & operating playbook", "Franchise planning & partner onboarding"],
    outcome: "A considered framework for growth, designed to make the brand experience more consistent as the business expands.",
  },
];
