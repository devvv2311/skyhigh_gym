export const fallbackPlans = [
  {
    _id: "starter-plan",
    name: "Starter",
    price: 1499,
    features: ["Full gym access", "Trainer check-in", "Locker support"],
  },
  {
    _id: "pro-plan",
    name: "Pro",
    price: 2499,
    popular: true,
    features: ["Everything in Starter", "Group classes", "Diet guidance"],
  },
  {
    _id: "elite-plan",
    name: "Elite",
    price: 3999,
    features: ["Personal coach", "Recovery support", "Progress reviews"],
  },
];

export const fallbackTrainers = [
  {
    _id: "trainer-1",
    name: "Maya Scott",
    expertise: "Strength & Conditioning",
    image:
      "https://images.unsplash.com/photo-1609899464724-16d8f2ff51fc?auto=format&fit=crop&w=900&q=80",
  },
  {
    _id: "trainer-2",
    name: "Noah Reed",
    expertise: "Functional Fitness",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=80",
  },
  {
    _id: "trainer-3",
    name: "Ava Brooks",
    expertise: "Mobility & Fat Loss",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80",
  },
];

export const stats = [
  { label: "Members", value: 1200, suffix: "+" },
  { label: "Expert Trainers", value: 12, suffix: "" },
  { label: "Weekly Classes", value: 30, suffix: "+" },
  { label: "Support", value: 7, suffix: " Days" },
];

export const whyUsItems = [
  {
    icon: "01",
    title: "Science-Based Training",
    description: "Programs shaped around measurable progress, recovery, and consistency.",
  },
  {
    icon: "02",
    title: "Certified Trainers",
    description: "Friendly coaches who correct form, guide plans, and simplify hard goals.",
  },
  {
    icon: "03",
    title: "Flexible Plans",
    description: "Starter to Elite memberships with room to customize based on budget.",
  },
  {
    icon: "04",
    title: "24/7 Access",
    description: "Train before sunrise or after work with a calm, premium environment.",
  },
  {
    icon: "05",
    title: "Community Support",
    description: "A motivating gym culture that feels welcoming for beginners and regulars.",
  },
  {
    icon: "06",
    title: "Progress Tracking",
    description: "Clear check-ins, practical updates, and a plan that evolves with you.",
  },
];

export const testimonials = [
  {
    name: "Rhea Malhotra",
    quote: "The space feels premium, but the coaching stays practical. I stayed consistent for the first time.",
  },
  {
    name: "Arjun Mehta",
    quote: "The Pro plan gave me structure without confusion. I knew exactly what to do each week.",
  },
  {
    name: "Sara Khan",
    quote: "The trainers are sharp and supportive. My form and confidence both improved quickly.",
  },
];

export const customAddons = [
  { name: "Personal Training Sessions", price: 1800 },
  { name: "Nutrition Coaching", price: 1200 },
  { name: "Locker Access", price: 500 },
  { name: "Pool Access", price: 900 },
  { name: "Sauna", price: 700 },
];

export const durations = [
  { value: "1 month", multiplier: 1, savings: "No savings" },
  { value: "3 months", multiplier: 3, discount: 0.08, savings: "Save 8%" },
  { value: "6 months", multiplier: 6, discount: 0.14, savings: "Save 14%" },
  { value: "1 year", multiplier: 12, discount: 0.2, savings: "Save 20%" },
];

