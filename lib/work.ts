export type Stop = {
  name: string;
  item: string;
  art: number;
  color: string;
  idea: string;
  subject: string;
  // Attach an approved case study here to replace the request for this roof.
  projectUrl?: string;
};

export const stops: Stop[] = [
  { name:"Production", item:"Camera", art:3, color:"#ff8ccf",
    idea:"What’s the shot they’ll remember?",
    subject:"film and photography" },
  { name:"Branding", item:"Elixir", art:1, color:"#b096ff",
    idea:"Would they know it was you without the logo?",
    subject:"brand identity and design" },
  { name:"Food & drink", item:"Coffee cup", art:4, color:"#67caff",
    idea:"Give them a craving they can’t scroll past.",
    subject:"food and beverage" },
  { name:"Retail", item:"Flower shop", art:5, color:"#82f3ca",
    idea:"Give window shoppers a reason to come in.",
    subject:"retail and local business" },
  { name:"Campaigns", item:"Yellow cab", art:0, color:"#ffc257",
    idea:"Make the whole block look twice.",
    subject:"advertising campaigns" },
  { name:"Social", item:"Subway", art:2, color:"#fa92ff",
    idea:"Make the ride home one stop too short.",
    subject:"social media and content" },
];
