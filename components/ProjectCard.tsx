"use client"
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Props {
  image: string;
  title: string;
  text: string;
  url: string;
}

const ProjectCard = ({ image, title, text, url }: Props) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  function handleFlip() {
    if (!isAnimating) {
      setIsFlipped(!isFlipped);
      setIsAnimating(true);
    }
  }

  // Prevents the flip action when clicking the link
  function handleLinkClick(e: React.MouseEvent) {
    e.stopPropagation();
  }

  return (
    <div
      onClick={handleFlip}
      className='w-[450px] h-[280px] rounded-md cursor-pointer'>
      <motion.div
        className='flip-card-inner w-full h-full'
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 360 }}
        transition={{ duration: 0.6, animationDirection: 'normal' }}
        onAnimationComplete={() => setIsAnimating(false)}
      >
        <div
          style={{ backgroundImage: `url(${image})` }}
          className='w-full h-full group relative flip-card-front bg-cover bg-center text-white rounded-lg p-4'>
          <div className='absolute inset-0 w-full h-full rounded-md bg-black opacity-0 group-hover:opacity-40' />
          <div className='absolute inset-0 w-full h-full text-[20px] pb-10 hidden group-hover:flex items-center z-[20] justify-center'>
            Learn more &gt;
          </div>
        </div>
        <div
          className='w-full h-full group relative flip-card-back bg-black bg-cover bg-center text-white rounded-lg p-4 flex flex-col justify-between'> {/* Adjusted for flex layout */}
          <div className='z-[30] space-y-4'>
            <h1 className='text-white text-2xl font-semibold'>{title}</h1>
            <p className='text-gray-200 text-[20px]'>
              {text}
            </p>
          </div>
          <a href={url} target="_blank" rel="noopener noreferrer" onClick={handleLinkClick} className='text-blue-500 hover:text-blue-700 self-start mb-3'>
            Visit Github link
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectCard;