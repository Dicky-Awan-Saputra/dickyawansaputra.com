import React from "react";
import { motion } from "framer-motion";

const FEATURED = [
    { 
        title: "Project 1 (Panda Store)", 
        img: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=1200&auto=format&fit=crop" 
    },
    { 
        title: "Project 2 (Trenzo News)", 
        img: "https://images.unsplash.com/photo-1499155286265-79a9dc9c6380?q=80&w=1200&auto=format&fit=crop" 
    },
    { 
        title: "Project 3 (Trenzo Exchange)", 
        img: "https://images.unsplash.com/photo-1517816428104-797678c7cf0d?q=80&w=1200&auto=format&fit=crop"
    },
];

const Container = ({ children }) => (
  <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
);

export default function HorizontalReel() {
  return (
    <section className="relative py-10">
      <Container>
        <div className="overflow-x-auto pb-4">
          <div className="flex min-w-max gap-4">
            {FEATURED.concat(FEATURED).map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 10 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                className="group relative h-64 w-[320px] flex-shrink-0 overflow-hidden rounded-2xl border border-black/5 bg-white dark:border-white/10 dark:bg-neutral-900"
              >
                <img src={item.img} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 text-sm font-medium text-white">{item.title}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
