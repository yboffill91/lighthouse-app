'use client';
import { ThreeDot } from 'react-loading-indicators';
import { motion } from 'framer-motion';

interface Props {
  fallback?: string;
}
const Loading = ({ fallback }: Props) => {
  return (
    <div className='h-screen w-full  flex-center flex-col z-50'>
      <ThreeDot variant='brick-stack' color='#fca311' size='medium' text='' />
      {fallback && (
        <motion.div
          animate={{ y: 0, opacity: 1 }}
          initial={{ y: 20, opacity: 0 }}
          transition={{ ease: 'easeInOut', duration: 1 }}
          className='mt-10'
        >
          {fallback}
        </motion.div>
      )}
    </div>
  );
};

export default Loading;
