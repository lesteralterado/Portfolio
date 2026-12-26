import { AnimatedTestimonials } from "./ui/animated-testimonials";
import alentonImg from "../assets/projects/alenton.png";

export default function AnimatedTestimonialsDemo() {
  const testimonials = [
    {
      quote:
        "Working with you has been a great experience! Your attention to detail and commitment to quality are impressive. I appreciate how quickly you implement revisions and debug issues. Your patience and willingness to understand requirements have made our collaboration smooth and productive. Keep up the excellent work!",
      name: "Rhia Jean",
      designation: "Alenton Perfect Touch",
      src: alentonImg,
    },
  ];
  return <AnimatedTestimonials testimonials={testimonials} />;
}
