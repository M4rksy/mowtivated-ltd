import { Project, Review } from './types';

export const projects: Project[] = [
  {
    id: 1,
    title: "The Guildford Oasis",
    description: "A complete garden transformation with bespoke outdoor kitchen, limestone terrace and seasonal planting.",
    before: "https://res.cloudinary.com/duiaovgje/image/upload/t_Landscape/Before_Image_wwyny0",
    after: "https://res.cloudinary.com/duiaovgje/image/upload/t_Landscape/After_Image_w0gedw"
  },
  {
    id: 2,
    title: "Godalming Family Garden",
    description: "Designed for entertaining with a children's play area, lighting and a garden room office space.",
    before: "https://res.cloudinary.com/duiaovgje/image/upload/t_Landscape/Before_Image_wwyny0",
    after: "https://res.cloudinary.com/duiaovgje/image/upload/t_Landscape/After_Image_w0gedw"
  },
];

export const reviews: Review[] = [
  {
    id: 1,
    name: "Claire B.",
    location: "Guildford",
    text: "Mowtivated completely transformed our garden. The landscaping is stunning and the ongoing maintenance keeps it looking perfect. The team are friendly, reliable and hugely talented.",
    rating: 5
  },
  {
    id: 2,
    name: "Andrew P.",
    location: "Godalming",
    text: "From the initial design to the final planting, every detail was thought through. Our garden room is the highlight — it's like having an extra room in the house!",
    rating: 5
  },
  {
    id: 3,
    name: "Laura S.",
    location: "Cranleigh",
    text: "We've been using Mowtivated for weekly maintenance and it's been faultless. The lawn always looks immaculate and the borders are beautifully kept.",
    rating: 5
  },
];
